import Foundation
import PDFKit
import AppKit

// Usage: pdfdump <pdf> <outdir> [renderWidth]
let args = CommandLine.arguments
let url = URL(fileURLWithPath: args[1])
let outDir = args[2]
let width = args.count > 3 ? CGFloat(Double(args[3]) ?? 900) : 900
try? FileManager.default.createDirectory(atPath: outDir, withIntermediateDirectories: true)
guard let doc = PDFDocument(url: url) else { print("cannot open"); exit(1) }
print("pages: \(doc.pageCount)")
var all = ""
for i in 0..<doc.pageCount {
    guard let page = doc.page(at: i) else { continue }
    let text = page.string ?? ""
    let name = String(format: "%03d", i + 1)
    try? text.write(toFile: "\(outDir)/p\(name).txt", atomically: true, encoding: .utf8)
    all += "=== PAGE \(i + 1) ===\n" + text + "\n"
    let bounds = page.bounds(for: .mediaBox)
    let scale = width / bounds.width
    let size = NSSize(width: width, height: bounds.height * scale)
    let img = page.thumbnail(of: size, for: .mediaBox)
    if let tiff = img.tiffRepresentation, let rep = NSBitmapImageRep(data: tiff),
       let png = rep.representation(using: .png, properties: [:]) {
        try? png.write(to: URL(fileURLWithPath: "\(outDir)/p\(name).png"))
    }
}
try? all.write(toFile: "\(outDir)/all.txt", atomically: true, encoding: .utf8)
print("done")
