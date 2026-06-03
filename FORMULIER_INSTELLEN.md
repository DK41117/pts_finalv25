# ⚡ Quote-formulier werkend maken — 5 minuten, gratis

Je website kan quote-aanvragen op **twee manieren** binnenkrijgen:
1. **Per e-mail** → info@precisiontsolutions.com
2. **Via WhatsApp** → +5999 665 5017

De WhatsApp-knoppen werken **direct, zonder instellen**.
Voor de **e-mail** is er één stap die alleen JIJ kunt doen (zie hieronder).
Dat is geen beperking van de website maar een beveiliging: alleen de eigenaar
van info@precisiontsolutions.com mag aanvragen naar dat adres laten sturen.

> **Belangrijk:** zolang je deze stap niet doet, gaat élke aanvraag automatisch
> via WhatsApp. Je verliest dus NOOIT een klant — ook niet nu meteen al.

---

## STAP 1 — Gratis Access Key aanmaken (2 min)

1. Ga naar **https://web3forms.com**
2. Klik **"Create Access Key"**
3. Vul in: **info@precisiontsolutions.com**
4. Open die mailbox → je hebt een **Access Key** ontvangen.
   Het is een lange code zoals: `a1b2c3d4-5678-90ab-cdef-1234567890ab`
5. Bevestig je e-mailadres als ze daarom vragen.

## STAP 2 — Code plakken in contact.html (2 min)

1. Open **`contact.html`** in een teksteditor (Kladblok / VS Code / etc.)
2. Druk **Ctrl+F** en zoek: `YOUR_WEB3FORMS_ACCESS_KEY`
   (Er staat een groot blok uitleg met ⚠️ omheen — je kunt het niet missen.)
3. Vervang ALLEEN die tekst door jouw code. Van:
   ```
   <input type="hidden" name="access_key" value="YOUR_WEB3FORMS_ACCESS_KEY" />
   ```
   naar (voorbeeld met jouw eigen code):
   ```
   <input type="hidden" name="access_key" value="a1b2c3d4-5678-90ab-cdef-1234567890ab" />
   ```
   > Laat de aanhalingstekens `" "` staan. Plak je code er netjes tussenin.
4. Sla op en upload de site opnieuw naar je webhost.

**Klaar.** Vanaf nu komt elke aanvraag binnen op info@precisiontsolutions.com.

---

## STAP 3 — TESTEN (heel belangrijk, 1 min)

Doe dit zeker na het uploaden, zodat je 100% zeker weet dat het werkt:

1. Open je site → ga naar Contact
2. Vul het formulier in met je **eigen** gegevens
3. Klik "Request appointment"
4. Controleer:
   - ✅ Komt de mail binnen op info@precisiontsolutions.com? **Kijk ook in SPAM**
     en markeer hem als "Geen spam" zodat volgende keren in je inbox komen.
   - ✅ Verschijnt de groene "Ook via WhatsApp versturen" knop? Werkt die?

Als de mail in spam belandt: voeg `noreply@web3forms.com` toe aan je contacten.

---

## Wat de klant ziet (zo werkt het)

1. Klant klikt **"Request Quote"** → komt op de contactpagina
2. Vult het formulier in en klikt **verzenden**
3. Dan:
   - ✅ Key ingevuld → aanvraag **gemaild** + groene WhatsApp-knop als extra
   - ⚠️ Key NIET ingevuld, of internetprobleem → automatisch een rode
     **"Verstuur via WhatsApp"** knop met alle gegevens al ingevuld

Zo raak je een lead **nooit** kwijt.

---

## Goed om te weten

- **Gratis plan:** 250 aanvragen per maand. Ruim voldoende.
- De Access Key is **geen geheim** — die mag gewoon in de website-code staan.
  Hij werkt als een doorgeefluik naar jouw e-mailadres.
- **WhatsApp-nummer wijzigen?** In `contact.html`, zoek:
  `var WHATSAPP_NUMBER = '59996655017';`
  Formaat: landcode + nummer, alleen cijfers (geen +, spaties of streepjes).
- De zwevende groene WhatsApp-knop rechtsonder op elke pagina werkt sowieso
  altijd, los van dit alles.
