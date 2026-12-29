# Python-delen av kodeeditoren. Lastes én gang inn i Pyodide, og `_kjor` kalles for hver kjøring.
# Forventer at `_skriv_js` (utskrift) og `_spor_js` (ber brukeren om et svar) er satt i navnerommet.

import builtins as _b
import io as _io
import json as _json
import linecache as _linecache
import os as _os
import sys as _sys
import traceback as _tb

try:
    from pyodide.ffi import can_run_sync as _kan_vente, run_sync as _vent
except ImportError:  # Testene kjører i vanlig Python.
    _kan_vente = None
    _vent = None

_FILNAVN = "main.py"
_MAKS_SPORING = 4000
# Hvor dypt brukerens kode kan kalle seg selv. languages.ts setter en lavere grense i WebKit.
_MAKS_DYBDE = 1000
# De innebygde navnene før første kjøring. Kode som overskriver for eksempel print, skal ikke påvirke neste kjøring.
_innebygde = dict(_b.__dict__)


class _Utskrift(_io.TextIOBase):
    encoding = "utf-8"

    def writable(self):
        return True

    def write(self, tekst):
        if not isinstance(tekst, str):
            raise TypeError("write() argument must be str")
        if tekst:
            _skriv_js(tekst)
        return len(tekst)


# Svaret fra brukeren, eller None når nettleseren ikke kan stoppe og vente (uten JSPI).
def _vent_paa_svar():
    if _kan_vente is None or not _kan_vente():
        return None
    return str(_vent(_spor_js()))


def _lag_input(forhandsdefinert):
    ko = list(forhandsdefinert)

    def input(ledetekst=""):
        _sys.stdout.write(str(ledetekst))
        if ko:
            verdi = str(ko.pop(0))
        else:
            verdi = _vent_paa_svar()
            if verdi is None:
                _sys.stdout.write("\n")
                raise EOFError("input() har ingen flere verdier")
        # Svaret skrives ut, slik at terminalen viser det som i vanlig Python.
        _sys.stdout.write(verdi + "\n")
        return verdi

    return input


def _gjenopprett_innebygde():
    for navn in set(_b.__dict__) - set(_innebygde):
        del _b.__dict__[navn]
    _b.__dict__.update(_innebygde)


# Egne .py-filer som brukeren har skrevet og importert, lastes på nytt neste gang.
def _glem_egne_moduler():
    mappe = _os.getcwd() + _os.sep
    for navn, modul in list(_sys.modules.items()):
        if str(getattr(modul, "__file__", "") or "").startswith(mappe):
            del _sys.modules[navn]


# Sporingen viser bare brukerens egne linjer, ikke oppsettet rundt.
def _feil(e):
    mappe = _os.getcwd() + _os.sep
    rammer = [r for r in _tb.extract_tb(e.__traceback__) if r.filename == _FILNAVN or r.filename.startswith(mappe)]
    linje = None
    for ramme in rammer:
        if ramme.filename == _FILNAVN:
            linje = ramme.lineno
    if isinstance(e, SyntaxError) and e.filename == _FILNAVN:
        linje = e.lineno
    sporing = "".join(["Traceback (most recent call last):\n", *_tb.format_list(rammer)]) if rammer else ""
    sporing += "".join(_tb.format_exception_only(type(e), e))
    melding = e.msg if isinstance(e, SyntaxError) and e.msg else str(e)
    return {
        "type": type(e).__name__,
        "melding": melding[:400],
        "linje": linje,
        # Slutten er viktigst, så en lang sporing kuttes i starten.
        "sporing": sporing[-_MAKS_SPORING:],
    }


# Kjører koden som et nytt program. Gir en tom tekst når alt gikk bra, ellers feilen som JSON.
def _kjor(kode, inndata_json):
    _gjenopprett_innebygde()
    ut = _Utskrift()
    _sys.stdout = ut
    _sys.stderr = ut
    _sys.stdin = _io.StringIO()
    _b.input = _lag_input(_json.loads(inndata_json))
    _sys.setrecursionlimit(_MAKS_DYBDE)
    _linecache.cache[_FILNAVN] = (len(kode), None, [linje + "\n" for linje in kode.split("\n")], _FILNAVN)
    try:
        exec(compile(kode, _FILNAVN, "exec"), {"__name__": "__main__"})
    except SystemExit:
        return ""
    except BaseException as e:
        return _json.dumps(_feil(e))
    finally:
        _glem_egne_moduler()
    return ""
