import XCTest
@testable import Dreamshift

/// A vault's slug (the sealed box's AAD names it): every case of web/vaultslug.cases.json, the same as the server, the
/// desktop app and Android. A vault set up before 2026-12-28 keeps the old rule's slug, and its name still fits it.
final class VaultSlugTests: XCTestCase {
    struct Cases: Decodable { var slugs: [Slug] }
    struct Slug: Decodable { var name: String; var slug: String; var old: String }

    func testSlugs() throws {
        let url = try XCTUnwrap(Bundle(for: VaultSlugTests.self).url(forResource: "vaultslug.cases", withExtension: "json"))
        let c = try JSONDecoder().decode(Cases.self, from: Data(contentsOf: url))
        XCTAssertGreaterThan(c.slugs.count, 5)
        for s in c.slugs {
            XCTAssertEqual(LoginsKey.slugOf(s.name), s.slug, s.name)
            XCTAssertEqual(LoginsKey.oldSlugOf(s.name), s.old, s.name)
            XCTAssertTrue(LoginsKey.slugFits(s.name, s.old) && LoginsKey.slugFits(s.name, s.slug), s.name)
        }
        XCTAssertFalse(LoginsKey.slugFits("Work", "s-ren"))
    }
}
