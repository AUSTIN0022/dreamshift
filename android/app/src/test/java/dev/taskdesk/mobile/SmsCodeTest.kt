package dev.taskdesk.mobile

import dev.taskdesk.mobile.vault.Slug
import dev.taskdesk.mobile.vault.SmsCode
import kotlinx.serialization.json.Json
import kotlinx.serialization.json.contentOrNull
import kotlinx.serialization.json.jsonArray
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.jsonPrimitive
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

/** The code inside an SMS: every case of web/sms.cases.json, which the iPhone's SMSCodeTests run too. */
class SmsCodeTest {
    @Test
    fun codes() {
        val file = Json.parseToJsonElement(javaClass.classLoader!!.getResource("sms.cases.json")!!.readText()).jsonObject
        val cases = file["cases"]!!.jsonArray.map { it.jsonObject }
        assertTrue(cases.size > 10)
        for (c in cases) {
            val text = c["text"]!!.jsonPrimitive.content
            assertEquals(text, c["want"]!!.jsonPrimitive.contentOrNull, SmsCode.extract(text))
        }
    }

    /** server/onepass.ts slugOf: the sealed box's AAD names it, so it must match the server's exactly. */
    @Test
    fun vaultSlugs() {
        assertEquals("privat-geschutzt", Slug.of("Privat (geschützt)"))
        assertEquals("linedesk", Slug.of("  Linedesk  "))
        assertEquals("vault", Slug.of("!!!"))
        assertEquals("a".repeat(40), Slug.of("a".repeat(50)))
    }
}
