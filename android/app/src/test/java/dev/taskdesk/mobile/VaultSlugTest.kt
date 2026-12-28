package dev.taskdesk.mobile

import dev.taskdesk.mobile.vault.Slug
import kotlinx.serialization.json.Json
import kotlinx.serialization.json.jsonArray
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.jsonPrimitive
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

/** A vault's slug (server/onepass.ts slugOf): the sealed box's AAD names it, so it must match the server's exactly.
 *  The cases are web/vaultslug.cases.json, the same the server, the desktop app and the iPhone run. */
class VaultSlugTest {
    @Test
    fun sharedCases() {
        val file = Json.parseToJsonElement(javaClass.classLoader!!.getResource("vaultslug.cases.json")!!.readText()).jsonObject
        val cases = file["slugs"]!!.jsonArray
        assertTrue(cases.size >= 10)
        for (c in cases) {
            val o = c.jsonObject
            val name = o["name"]!!.jsonPrimitive.content
            val slug = o["slug"]!!.jsonPrimitive.content
            val old = o["old"]!!.jsonPrimitive.content
            assertEquals(name, slug, Slug.of(name))
            assertEquals(name, old, Slug.old(name))
            assertTrue(name, Slug.fits(name, slug))
            assertTrue(name, Slug.fits(name, old))
        }
        // A vault set up before keeps its name in the dialog; another name on its slug does not pass.
        assertTrue(Slug.fits("Søren", "s-ren"))
        assertFalse(Slug.fits("Work", "s-ren"))
    }
}
