import { CommonMistake, Reminder } from "../../../../components/lesson/LessonNote/LessonNote";
import { LessonCode } from "../../../../components/lesson/LessonCode/LessonCode";
import { LessonOutput } from "../../../../components/lesson/LessonOutput/LessonOutput";
import { LessonTable } from "../../../../components/lesson/LessonTable/LessonTable";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";

// Tema 4.4: et helt eksempel. Klassen Account samler innkapsling, validering og metoder, og er et mønster du kan bruke i øvingene.
export function TemaAccount() {
  return (
    <>
      <p>Her setter vi sammen det du har lært i denne forelesningen. <code>Account</code> har to felt. Eieren settes én gang, i konstruktøren, og saldoen endres bare med metodene. Hver metode sjekker sine argumenter før den gjør noe.</p>

      <LessonCode language="java" code={`class Account {
  private final String owner;
  private double balance;

  Account(String owner) {
    if (owner == null || owner.isBlank()) {
      throw new IllegalArgumentException("Eieren må ha et navn");
    }
    this.owner = owner;
  }

  void deposit(double amount) {
    if (amount <= 0) {
      throw new IllegalArgumentException("Innskudd må være positivt");
    }
    balance = balance + amount;
  }

  void withdraw(double amount) {
    if (amount <= 0 || amount > balance) {
      throw new IllegalArgumentException("Ugyldig uttak");
    }
    balance = balance - amount;
  }

  String getOwner() {
    return owner;
  }

  double getBalance() {
    return balance;
  }
}

public class Main {
  public static void main(String[] args) {
    Account konto = new Account("Ola");
    konto.deposit(500);
    konto.withdraw(120);
    System.out.println(konto.getOwner() + ": " + konto.getBalance());
  }
}`} />
      <LessonOutput output={"Ola: 380.0"} />

      <LessonTable label="Følg kontoen linje for linje" columns={["Kall", "owner", "balance"]} rows={[
        ["new Account(\"Ola\")", "Ola", "0.0"],
        ["deposit(500)", "Ola", "500.0"],
        ["withdraw(120)", "Ola", "380.0"],
      ]} />

      <p>Det er tre regler som gjelder hele tiden, og klassen sikrer dem selv:</p>
      <ul>
        <li><code>owner</code> er aldri tom, fordi konstruktøren sjekker den, og feltet er <code>final</code>.</li>
        <li><code>balance</code> er aldri negativ, fordi <code>withdraw</code> sjekker at uttaket ikke er større enn saldoen.</li>
        <li>Feltene kan bare endres av metodene i klassen.</li>
      </ul>

      <Reminder><code>final</code> på <code>owner</code> betyr at feltet bare kan settes i konstruktøren. Etterpå kan ingen endre eieren.</Reminder>
      <CommonMistake>
        Å sjekke <code>amount &gt; balance</code> bare i <code>main</code> gjør at en annen del av programmet kan kalle <code>withdraw</code> uten sjekken. Sjekken må stå i metoden.
      </CommonMistake>

      <h3>Prøv selv</h3>
      <p><b>1.</b> Skrives det ut noe? Hvorfor?</p>
      <LessonCode language="java" code={`class Account {
  private double balance;

  void deposit(double amount) {
    if (amount <= 0) {
      throw new IllegalArgumentException("Innskudd må være positivt");
    }
    balance = balance + amount;
  }

  void withdraw(double amount) {
    if (amount <= 0 || amount > balance) {
      throw new IllegalArgumentException("Ugyldig uttak");
    }
    balance = balance - amount;
  }

  double getBalance() {
    return balance;
  }
}

public class Main {
  public static void main(String[] args) {
    Account konto = new Account();
    konto.deposit(100);
    konto.withdraw(150);
    System.out.println(konto.getBalance());
  }
}`} />
      <LectureFold title="Løsning" reveal={{ vis: "Vis svar", skjul: "Skjul svar" }}>
        <p>Ingenting skrives ut. <code>withdraw(150)</code> er større enn saldoen 100.0, så metoden kaster et unntak. Linjen med <code>println</code> nås ikke.</p>
      </LectureFold>
    </>
  );
}
