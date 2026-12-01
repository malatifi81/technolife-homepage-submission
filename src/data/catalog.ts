// داده‌ی نمونه‌ی ساختگی و قطعی؛ تولیدشده با scripts/generate-sample-catalog.py — ویرایش دستی نکنید.
import type { Product, LandingModule, FooterGroup, FooterLink, ContactGroup, NavCategory } from '@/types';
export const products: Product[] = [
 {
  "id": "p001",
  "code": "SMP-001",
  "name": "گوشی موبایل نمونه بتا ۲۵۶ گیگابایت (مدل B01)",
  "price": 53379000,
  "salePrice": 53379000,
  "stock": 29,
  "group": "نمونه",
  "deadline": null,
  "permanent": false,
  "color": "#d946ef",
  "hue": 290
 },
 {
  "id": "p002",
  "code": "SMP-002",
  "name": "هندزفری بلوتوثی نمونه گاما مدل لایت (مدل C02)",
  "price": 2792000,
  "salePrice": 2234000,
  "stock": 17,
  "group": "نمونه",
  "deadline": null,
  "permanent": false,
  "color": "#d946ef",
  "hue": 173,
  "rollingHours": 25
 },
 {
  "id": "p003",
  "code": "SMP-003",
  "name": "پاوربانک نمونه دلتا ۲۰۰۰۰ میلی‌آمپر (مدل D03)",
  "price": 1882000,
  "salePrice": 1581000,
  "stock": 40,
  "group": "نمونه",
  "deadline": null,
  "permanent": false,
  "color": null,
  "hue": 188,
  "rollingHours": 26
 },
 {
  "id": "p004",
  "code": "SMP-004",
  "name": "لپ‌تاپ نمونه سیگما ۱۵ اینچ (مدل E04)",
  "price": 64338000,
  "salePrice": 59191000,
  "stock": 31,
  "group": "نمونه",
  "deadline": null,
  "permanent": false,
  "color": "#e5e7eb",
  "hue": 142,
  "rollingHours": 27
 },
 {
  "id": "p005",
  "code": "SMP-005",
  "name": "سرخ‌کن بدون روغن نمونه امگا مدل حرفه‌ای (مدل F05)",
  "price": 26421000,
  "salePrice": 20608000,
  "stock": 1,
  "group": "نمونه",
  "deadline": null,
  "permanent": false,
  "color": "#16a34a",
  "hue": 145,
  "rollingHours": 28
 },
 {
  "id": "p006",
  "code": "SMP-006",
  "name": "گوشی موبایل نمونه زتا ۱۲۸ گیگابایت (مدل G06)",
  "price": 25138000,
  "salePrice": 25138000,
  "stock": 19,
  "group": "نمونه",
  "deadline": null,
  "permanent": false,
  "color": null,
  "hue": 206
 },
 {
  "id": "p007",
  "code": "SMP-007",
  "name": "هندزفری بلوتوثی نمونه اتا مدل پرو (مدل H07)",
  "price": 3186000,
  "salePrice": 3186000,
  "stock": 40,
  "group": "نمونه",
  "deadline": null,
  "permanent": false,
  "color": "#f59e0b",
  "hue": 164
 },
 {
  "id": "p008",
  "code": "SMP-008",
  "name": "پاوربانک نمونه تتا ۱۰۰۰۰ میلی‌آمپر (مدل A08)",
  "price": 765000,
  "salePrice": 650000,
  "stock": 2,
  "group": "نمونه",
  "deadline": null,
  "permanent": false,
  "color": "#1d4ed8",
  "hue": 44,
  "rollingHours": 31
 },
 {
  "id": "p009",
  "code": "SMP-009",
  "name": "لپ‌تاپ نمونه کاپا ۱۴ اینچ (مدل B09)",
  "price": 36252000,
  "salePrice": 29002000,
  "stock": 33,
  "group": "نمونه",
  "deadline": null,
  "permanent": false,
  "color": "#f59e0b",
  "hue": 178,
  "rollingHours": 32
 },
 {
  "id": "p010",
  "code": "SMP-010",
  "name": "سشوار نمونه لامبدا مدل کلاسیک (مدل C10)",
  "price": 39861000,
  "salePrice": 39861000,
  "stock": 14,
  "group": "نمونه",
  "deadline": null,
  "permanent": false,
  "color": "#f59e0b",
  "hue": 208
 },
 {
  "id": "p011",
  "code": "SMP-011",
  "name": "گوشی موبایل نمونه میو ۵۱۲ گیگابایت (مدل D11)",
  "price": 84157000,
  "salePrice": 76583000,
  "stock": 8,
  "group": "نمونه",
  "deadline": 1812661200000,
  "permanent": false,
  "color": null,
  "hue": 217
 },
 {
  "id": "p012",
  "code": "SMP-012",
  "name": "سشوار نمونه آلفا مدل کلاسیک (مدل E12)",
  "price": 39638000,
  "salePrice": 39638000,
  "stock": 5,
  "group": "نمونه",
  "deadline": null,
  "permanent": false,
  "color": "#1d4ed8",
  "hue": 124
 },
 {
  "id": "p013",
  "code": "SMP-013",
  "name": "ساعت هوشمند نمونه بتا ۴۴ میلی‌متر (مدل F13)",
  "price": 14691000,
  "salePrice": 11900000,
  "stock": 6,
  "group": "نمونه",
  "deadline": 1816711200000,
  "permanent": false,
  "color": "#d946ef",
  "hue": 289
 },
 {
  "id": "p014",
  "code": "SMP-014",
  "name": "گوشی موبایل نمونه گاما ۵۱۲ گیگابایت (مدل G14)",
  "price": 19402000,
  "salePrice": 19014000,
  "stock": 23,
  "group": "نمونه",
  "deadline": null,
  "permanent": false,
  "color": "#1b1b1b",
  "hue": 212
 },
 {
  "id": "p015",
  "code": "SMP-015",
  "name": "سشوار نمونه دلتا مدل حرفه‌ای (مدل H15)",
  "price": 7522000,
  "salePrice": 6695000,
  "stock": 21,
  "group": "نمونه",
  "deadline": null,
  "permanent": false,
  "color": "#e5e7eb",
  "hue": 2
 },
 {
  "id": "p016",
  "code": "SMP-016",
  "name": "ساعت هوشمند نمونه سیگما ۴۱ میلی‌متر (مدل A16)",
  "price": 23117000,
  "salePrice": 19418000,
  "stock": 33,
  "group": "نمونه",
  "deadline": 1826755200000,
  "permanent": false,
  "color": "#d946ef",
  "hue": 29
 },
 {
  "id": "p017",
  "code": "SMP-017",
  "name": "گوشی موبایل نمونه امگا ۵۱۲ گیگابایت (مدل B17)",
  "price": 72252000,
  "salePrice": 72252000,
  "stock": 22,
  "group": "نمونه",
  "deadline": null,
  "permanent": false,
  "color": null,
  "hue": 245
 },
 {
  "id": "p018",
  "code": "SMP-018",
  "name": "سشوار نمونه زتا مدل کلاسیک (مدل C18)",
  "price": 57356000,
  "salePrice": 52194000,
  "stock": 28,
  "group": "نمونه",
  "deadline": 1823497200000,
  "permanent": false,
  "color": "#16a34a",
  "hue": 173
 },
 {
  "id": "p019",
  "code": "SMP-019",
  "name": "ساعت هوشمند نمونه اتا ۴۴ میلی‌متر (مدل D19)",
  "price": 26706000,
  "salePrice": 24570000,
  "stock": 24,
  "group": "نمونه",
  "deadline": 1803200400000,
  "permanent": false,
  "color": "#1d4ed8",
  "hue": 230
 },
 {
  "id": "p020",
  "code": "SMP-020",
  "name": "گوشی موبایل نمونه تتا ۵۱۲ گیگابایت (مدل E20)",
  "price": 31489000,
  "salePrice": 31489000,
  "stock": 24,
  "group": "نمونه",
  "deadline": null,
  "permanent": false,
  "color": "#1d4ed8",
  "hue": 315
 },
 {
  "id": "p021",
  "code": "SMP-021",
  "name": "گوشی موبایل نمونه کاپا ۱۲۸ گیگابایت (مدل F21)",
  "price": 30084000,
  "salePrice": 26173000,
  "stock": 18,
  "group": "نمونه",
  "deadline": 1813755600000,
  "permanent": false,
  "color": "#9ca3af",
  "hue": 272
 },
 {
  "id": "p022",
  "code": "SMP-022",
  "name": "گوشی موبایل نمونه لامبدا ۲۵۶ گیگابایت (مدل G22)",
  "price": 14165000,
  "salePrice": 11332000,
  "stock": 38,
  "group": "نمونه",
  "deadline": 1817359200000,
  "permanent": false,
  "color": "#16a34a",
  "hue": 260
 },
 {
  "id": "p023",
  "code": "SMP-023",
  "name": "گوشی موبایل نمونه میو ۵۱۲ گیگابایت (مدل H23)",
  "price": 60642000,
  "salePrice": 57610000,
  "stock": 6,
  "group": "نمونه",
  "deadline": 1819396800000,
  "permanent": false,
  "color": null,
  "hue": 8
 },
 {
  "id": "p024",
  "code": "SMP-024",
  "name": "گوشی موبایل نمونه آلفا ۱۲۸ گیگابایت (مدل A24)",
  "price": 17303000,
  "salePrice": 15054000,
  "stock": 34,
  "group": "نمونه",
  "deadline": 1807783200000,
  "permanent": false,
  "color": "#d946ef",
  "hue": 72
 },
 {
  "id": "p025",
  "code": "SMP-025",
  "name": "گوشی موبایل نمونه بتا ۲۵۶ گیگابایت (مدل B25)",
  "price": 31836000,
  "salePrice": 31836000,
  "stock": 16,
  "group": "نمونه",
  "deadline": null,
  "permanent": false,
  "color": "#16a34a",
  "hue": 39
 },
 {
  "id": "p026",
  "code": "SMP-026",
  "name": "گوشی موبایل نمونه گاما ۵۱۲ گیگابایت (مدل C26)",
  "price": 71573000,
  "salePrice": 71573000,
  "stock": 33,
  "group": "نمونه",
  "deadline": null,
  "permanent": false,
  "color": null,
  "hue": 258
 },
 {
  "id": "p027",
  "code": "SMP-027",
  "name": "گوشی موبایل نمونه دلتا ۱۲۸ گیگابایت (مدل D27)",
  "price": 81386000,
  "salePrice": 81386000,
  "stock": 4,
  "group": "نمونه",
  "deadline": null,
  "permanent": false,
  "color": "#e5e7eb",
  "hue": 68
 },
 {
  "id": "p028",
  "code": "SMP-028",
  "name": "گوشی موبایل نمونه سیگما ۲۵۶ گیگابایت (مدل E28)",
  "price": 52834000,
  "salePrice": 52834000,
  "stock": 37,
  "group": "نمونه",
  "deadline": null,
  "permanent": false,
  "color": "#d946ef",
  "hue": 195
 },
 {
  "id": "p029",
  "code": "SMP-029",
  "name": "گوشی موبایل نمونه امگا ۵۱۲ گیگابایت (مدل F29)",
  "price": 66996000,
  "salePrice": 66996000,
  "stock": 40,
  "group": "نمونه",
  "deadline": null,
  "permanent": false,
  "color": "#1d4ed8",
  "hue": 355
 },
 {
  "id": "p030",
  "code": "SMP-030",
  "name": "گوشی موبایل نمونه زتا ۱۲۸ گیگابایت (مدل G30)",
  "price": 60810000,
  "salePrice": 60810000,
  "stock": 6,
  "group": "نمونه",
  "deadline": null,
  "permanent": false,
  "color": "#1b1b1b",
  "hue": 232
 },
 {
  "id": "p031",
  "code": "SMP-031",
  "name": "لپ‌تاپ نمونه اتا ۱۵ اینچ (مدل H31)",
  "price": 30121000,
  "salePrice": 27109000,
  "stock": 0,
  "group": "نمونه",
  "deadline": 1812099600000,
  "permanent": false,
  "color": "#e5e7eb",
  "hue": 109
 },
 {
  "id": "p032",
  "code": "SMP-032",
  "name": "لپ‌تاپ نمونه تتا ۱۶ اینچ (مدل A32)",
  "price": 91487000,
  "salePrice": 91487000,
  "stock": 18,
  "group": "نمونه",
  "deadline": null,
  "permanent": false,
  "color": null,
  "hue": 237
 },
 {
  "id": "p033",
  "code": "SMP-033",
  "name": "لپ‌تاپ نمونه کاپا ۱۴ اینچ (مدل B33)",
  "price": 118904000,
  "salePrice": 105825000,
  "stock": 21,
  "group": "نمونه",
  "deadline": 1822752000000,
  "permanent": false,
  "color": "#e5e7eb",
  "hue": 256
 },
 {
  "id": "p034",
  "code": "SMP-034",
  "name": "لپ‌تاپ نمونه لامبدا ۱۵ اینچ (مدل C34)",
  "price": 98187000,
  "salePrice": 98187000,
  "stock": 15,
  "group": "نمونه",
  "deadline": null,
  "permanent": false,
  "color": null,
  "hue": 42
 },
 {
  "id": "p035",
  "code": "SMP-035",
  "name": "لپ‌تاپ نمونه میو ۱۶ اینچ (مدل D35)",
  "price": 51367000,
  "salePrice": 40580000,
  "stock": 31,
  "group": "نمونه",
  "deadline": 1811862000000,
  "permanent": false,
  "color": null,
  "hue": 212
 },
 {
  "id": "p036",
  "code": "SMP-036",
  "name": "لپ‌تاپ نمونه آلفا ۱۴ اینچ (مدل E36)",
  "price": 46675000,
  "salePrice": 44808000,
  "stock": 15,
  "group": "نمونه",
  "deadline": 1823695200000,
  "permanent": false,
  "color": "#1d4ed8",
  "hue": 338
 },
 {
  "id": "p037",
  "code": "SMP-037",
  "name": "لپ‌تاپ نمونه بتا ۱۵ اینچ (مدل F37)",
  "price": 65503000,
  "salePrice": 60918000,
  "stock": 26,
  "group": "نمونه",
  "deadline": 1807653600000,
  "permanent": false,
  "color": "#9ca3af",
  "hue": 201
 },
 {
  "id": "p038",
  "code": "SMP-038",
  "name": "لپ‌تاپ نمونه گاما ۱۶ اینچ (مدل G38)",
  "price": 73145000,
  "salePrice": 70219000,
  "stock": 18,
  "group": "نمونه",
  "deadline": 1822636800000,
  "permanent": false,
  "color": null,
  "hue": 130
 },
 {
  "id": "p039",
  "code": "SMP-039",
  "name": "لپ‌تاپ نمونه دلتا ۱۴ اینچ (مدل H39)",
  "price": 76967000,
  "salePrice": 75428000,
  "stock": 5,
  "group": "نمونه",
  "deadline": 1819303200000,
  "permanent": false,
  "color": "#1b1b1b",
  "hue": 183
 },
 {
  "id": "p040",
  "code": "SMP-040",
  "name": "لپ‌تاپ نمونه سیگما ۱۵ اینچ (مدل A40)",
  "price": 101804000,
  "salePrice": 101804000,
  "stock": 6,
  "group": "نمونه",
  "deadline": null,
  "permanent": false,
  "color": "#9ca3af",
  "hue": 322
 },
 {
  "id": "p041",
  "code": "SMP-041",
  "name": "اپیلاتور نمونه امگا مدل حرفه‌ای (مدل B41)",
  "price": 53308000,
  "salePrice": 53308000,
  "stock": 39,
  "group": "نمونه",
  "deadline": null,
  "permanent": false,
  "color": "#9ca3af",
  "hue": 19
 },
 {
  "id": "p042",
  "code": "SMP-042",
  "name": "سشوار نمونه زتا مدل کلاسیک (مدل C42)",
  "price": 41201000,
  "salePrice": 39141000,
  "stock": 19,
  "group": "نمونه",
  "deadline": 1816362000000,
  "permanent": false,
  "color": "#1b1b1b",
  "hue": 154
 },
 {
  "id": "p043",
  "code": "SMP-043",
  "name": "سرخ‌کن بدون روغن نمونه اتا مدل حرفه‌ای (مدل D43)",
  "price": 4630000,
  "salePrice": 4630000,
  "stock": 25,
  "group": "نمونه",
  "deadline": null,
  "permanent": false,
  "color": null,
  "hue": 202
 },
 {
  "id": "p044",
  "code": "SMP-044",
  "name": "اپیلاتور نمونه تتا مدل کلاسیک (مدل E44)",
  "price": 46033000,
  "salePrice": 44192000,
  "stock": 15,
  "group": "نمونه",
  "deadline": 1819767600000,
  "permanent": false,
  "color": "#1b1b1b",
  "hue": 155
 },
 {
  "id": "p045",
  "code": "SMP-045",
  "name": "سشوار نمونه کاپا مدل حرفه‌ای (مدل F45)",
  "price": 27889000,
  "salePrice": 27052000,
  "stock": 18,
  "group": "نمونه",
  "deadline": 1821913200000,
  "permanent": false,
  "color": null,
  "hue": 75
 },
 {
  "id": "p046",
  "code": "SMP-046",
  "name": "سرخ‌کن بدون روغن نمونه لامبدا مدل کلاسیک (مدل G46)",
  "price": 12090000,
  "salePrice": 11606000,
  "stock": 29,
  "group": "نمونه",
  "deadline": 1806188400000,
  "permanent": false,
  "color": "#1d4ed8",
  "hue": 140
 },
 {
  "id": "p047",
  "code": "SMP-047",
  "name": "اپیلاتور نمونه میو مدل حرفه‌ای (مدل H47)",
  "price": 30007000,
  "salePrice": 28807000,
  "stock": 5,
  "group": "نمونه",
  "deadline": 1807203600000,
  "permanent": false,
  "color": null,
  "hue": 286
 },
 {
  "id": "p048",
  "code": "SMP-048",
  "name": "سشوار نمونه آلفا مدل کلاسیک (مدل A48)",
  "price": 13863000,
  "salePrice": 13863000,
  "stock": 15,
  "group": "نمونه",
  "deadline": null,
  "permanent": false,
  "color": "#9ca3af",
  "hue": 73
 },
 {
  "id": "p049",
  "code": "SMP-049",
  "name": "سرخ‌کن بدون روغن نمونه بتا مدل حرفه‌ای (مدل B49)",
  "price": 44483000,
  "salePrice": 44483000,
  "stock": 33,
  "group": "نمونه",
  "deadline": null,
  "permanent": false,
  "color": "#9ca3af",
  "hue": 275
 },
 {
  "id": "p050",
  "code": "SMP-050",
  "name": "اپیلاتور نمونه گاما مدل کلاسیک (مدل C50)",
  "price": 51455000,
  "salePrice": 49397000,
  "stock": 22,
  "group": "نمونه",
  "deadline": 1823774400000,
  "permanent": false,
  "color": "#1d4ed8",
  "hue": 29
 },
 {
  "id": "p051",
  "code": "SMP-051",
  "name": "شارژر دیواری نمونه دلتا ۳۰ وات (مدل D51)",
  "price": 600000,
  "salePrice": 522000,
  "stock": 1,
  "group": "نمونه",
  "deadline": 1812682800000,
  "permanent": false,
  "color": "#1d4ed8",
  "hue": 130
 },
 {
  "id": "p052",
  "code": "SMP-052",
  "name": "پاوربانک نمونه سیگما ۱۰۰۰۰ میلی‌آمپر (مدل E52)",
  "price": 3936000,
  "salePrice": 3267000,
  "stock": 9,
  "group": "نمونه",
  "deadline": 1826755200000,
  "permanent": false,
  "color": "#9ca3af",
  "hue": 93
 },
 {
  "id": "p053",
  "code": "SMP-053",
  "name": "هندزفری بلوتوثی نمونه امگا مدل لایت (مدل F53)",
  "price": 8568000,
  "salePrice": 7540000,
  "stock": 34,
  "group": "نمونه",
  "deadline": 1811836800000,
  "permanent": false,
  "color": "#f59e0b",
  "hue": 210
 },
 {
  "id": "p054",
  "code": "SMP-054",
  "name": "شارژر دیواری نمونه زتا ۳۰ وات (مدل G54)",
  "price": 2891000,
  "salePrice": 2891000,
  "stock": 11,
  "group": "نمونه",
  "deadline": null,
  "permanent": false,
  "color": null,
  "hue": 7
 },
 {
  "id": "p055",
  "code": "SMP-055",
  "name": "پاوربانک نمونه اتا ۲۰۰۰۰ میلی‌آمپر (مدل H55)",
  "price": 4976000,
  "salePrice": 4976000,
  "stock": 20,
  "group": "نمونه",
  "deadline": null,
  "permanent": false,
  "color": "#e5e7eb",
  "hue": 261
 },
 {
  "id": "p056",
  "code": "SMP-056",
  "name": "هندزفری بلوتوثی نمونه تتا مدل لایت (مدل A56)",
  "price": 4419000,
  "salePrice": 3535000,
  "stock": 33,
  "group": "نمونه",
  "deadline": 1802862000000,
  "permanent": false,
  "color": "#9ca3af",
  "hue": 120
 },
 {
  "id": "p057",
  "code": "SMP-057",
  "name": "شارژر دیواری نمونه کاپا ۳۰ وات (مدل B57)",
  "price": 986000,
  "salePrice": 769000,
  "stock": 12,
  "group": "نمونه",
  "deadline": 1819098000000,
  "permanent": false,
  "color": "#16a34a",
  "hue": 229
 },
 {
  "id": "p058",
  "code": "SMP-058",
  "name": "پاوربانک نمونه لامبدا ۱۰۰۰۰ میلی‌آمپر (مدل C58)",
  "price": 1934000,
  "salePrice": 1683000,
  "stock": 32,
  "group": "نمونه",
  "deadline": 1800021600000,
  "permanent": false,
  "color": "#1d4ed8",
  "hue": 237
 },
 {
  "id": "p059",
  "code": "SMP-059",
  "name": "هندزفری بلوتوثی نمونه میو مدل لایت (مدل D59)",
  "price": 5404000,
  "salePrice": 5080000,
  "stock": 29,
  "group": "نمونه",
  "deadline": 1816160400000,
  "permanent": false,
  "color": "#e5e7eb",
  "hue": 138
 },
 {
  "id": "p060",
  "code": "SMP-060",
  "name": "شارژر دیواری نمونه آلفا ۳۰ وات (مدل E60)",
  "price": 1122000,
  "salePrice": 965000,
  "stock": 17,
  "group": "نمونه",
  "deadline": 1813680000000,
  "permanent": false,
  "color": "#e5e7eb",
  "hue": 52
 },
 {
  "id": "p061",
  "code": "SMP-061",
  "name": "هندزفری بلوتوثی نمونه بتا مدل پرو (مدل F61)",
  "price": 2595000,
  "salePrice": 2050000,
  "stock": 25,
  "group": "نمونه",
  "deadline": 1819652400000,
  "permanent": false,
  "color": null,
  "hue": 188
 },
 {
  "id": "p062",
  "code": "SMP-062",
  "name": "ساعت هوشمند نمونه گاما ۴۱ میلی‌متر (مدل G62)",
  "price": 20292000,
  "salePrice": 18872000,
  "stock": 36,
  "group": "نمونه",
  "deadline": 1815148800000,
  "permanent": false,
  "color": null,
  "hue": 102
 },
 {
  "id": "p063",
  "code": "SMP-063",
  "name": "هندزفری بلوتوثی نمونه دلتا مدل ایر (مدل H63)",
  "price": 9364000,
  "salePrice": 9364000,
  "stock": 37,
  "group": "نمونه",
  "deadline": null,
  "permanent": false,
  "color": "#d946ef",
  "hue": 351
 },
 {
  "id": "p064",
  "code": "SMP-064",
  "name": "ساعت هوشمند نمونه سیگما ۴۱ میلی‌متر (مدل A64)",
  "price": 16792000,
  "salePrice": 15113000,
  "stock": 38,
  "group": "نمونه",
  "deadline": 1807279200000,
  "permanent": false,
  "color": "#1d4ed8",
  "hue": 305
 },
 {
  "id": "p065",
  "code": "SMP-065",
  "name": "هندزفری بلوتوثی نمونه امگا مدل لایت (مدل B65)",
  "price": 2359000,
  "salePrice": 2194000,
  "stock": 0,
  "group": "نمونه",
  "deadline": 1805785200000,
  "permanent": false,
  "color": null,
  "hue": 72
 },
 {
  "id": "p066",
  "code": "SMP-066",
  "name": "ساعت هوشمند نمونه زتا ۴۱ میلی‌متر (مدل C66)",
  "price": 27848000,
  "salePrice": 23671000,
  "stock": 17,
  "group": "نمونه",
  "deadline": 1802426400000,
  "permanent": false,
  "color": null,
  "hue": 256
 },
 {
  "id": "p067",
  "code": "SMP-067",
  "name": "هندزفری بلوتوثی نمونه اتا مدل پرو (مدل D67)",
  "price": 3193000,
  "salePrice": 2810000,
  "stock": 9,
  "group": "نمونه",
  "deadline": 1823302800000,
  "permanent": false,
  "color": null,
  "hue": 185
 },
 {
  "id": "p068",
  "code": "SMP-068",
  "name": "ساعت هوشمند نمونه تتا ۴۱ میلی‌متر (مدل E68)",
  "price": 27149000,
  "salePrice": 21719000,
  "stock": 16,
  "group": "نمونه",
  "deadline": 1813222800000,
  "permanent": false,
  "color": null,
  "hue": 88
 },
 {
  "id": "p069",
  "code": "SMP-069",
  "name": "دریل شارژی نمونه کاپا ۱۲ ولت (مدل F69)",
  "price": 3024000,
  "salePrice": 2449000,
  "stock": 13,
  "group": "نمونه",
  "deadline": 1823407200000,
  "permanent": false,
  "color": "#f59e0b",
  "hue": 231
 },
 {
  "id": "p070",
  "code": "SMP-070",
  "name": "دریل شارژی نمونه لامبدا ۱۸ ولت (مدل G70)",
  "price": 7278000,
  "salePrice": 6550000,
  "stock": 23,
  "group": "نمونه",
  "deadline": 1826805600000,
  "permanent": false,
  "color": "#e5e7eb",
  "hue": 52
 },
 {
  "id": "p071",
  "code": "SMP-071",
  "name": "دریل شارژی نمونه میو ۲۴ ولت (مدل H71)",
  "price": 12980000,
  "salePrice": 12331000,
  "stock": 12,
  "group": "نمونه",
  "deadline": 1815958800000,
  "permanent": false,
  "color": "#9ca3af",
  "hue": 74
 },
 {
  "id": "p072",
  "code": "SMP-072",
  "name": "دریل شارژی نمونه آلفا ۱۲ ولت (مدل A72)",
  "price": 4532000,
  "salePrice": 4351000,
  "stock": 22,
  "group": "نمونه",
  "deadline": 1809248400000,
  "permanent": false,
  "color": null,
  "hue": 222
 },
 {
  "id": "p073",
  "code": "SMP-073",
  "name": "دریل شارژی نمونه بتا ۱۸ ولت (مدل B73)",
  "price": 9923000,
  "salePrice": 9228000,
  "stock": 0,
  "group": "نمونه",
  "deadline": 1809766800000,
  "permanent": false,
  "color": "#9ca3af",
  "hue": 181
 },
 {
  "id": "p074",
  "code": "SMP-074",
  "name": "دریل شارژی نمونه گاما ۲۴ ولت (مدل C74)",
  "price": 14668000,
  "salePrice": 13935000,
  "stock": 8,
  "group": "نمونه",
  "deadline": 1811793600000,
  "permanent": false,
  "color": null,
  "hue": 154
 },
 {
  "id": "p075",
  "code": "SMP-075",
  "name": "دریل شارژی نمونه دلتا ۱۲ ولت (مدل D75)",
  "price": 5601000,
  "salePrice": 5601000,
  "stock": 37,
  "group": "نمونه",
  "deadline": null,
  "permanent": false,
  "color": "#f59e0b",
  "hue": 41
 },
 {
  "id": "p076",
  "code": "SMP-076",
  "name": "دریل شارژی نمونه سیگما ۱۸ ولت (مدل E76)",
  "price": 9647000,
  "salePrice": 8200000,
  "stock": 37,
  "group": "نمونه",
  "deadline": 1810303200000,
  "permanent": false,
  "color": "#e5e7eb",
  "hue": 110
 },
 {
  "id": "p077",
  "code": "SMP-077",
  "name": "دریل شارژی نمونه امگا ۲۴ ولت (مدل F77)",
  "price": 12298000,
  "salePrice": 12298000,
  "stock": 18,
  "group": "نمونه",
  "deadline": null,
  "permanent": false,
  "color": null,
  "hue": 269
 },
 {
  "id": "p078",
  "code": "SMP-078",
  "name": "دریل شارژی نمونه زتا ۱۲ ولت (مدل G78)",
  "price": 6922000,
  "salePrice": 6922000,
  "stock": 25,
  "group": "نمونه",
  "deadline": null,
  "permanent": false,
  "color": null,
  "hue": 246
 },
 {
  "id": "p079",
  "code": "SMP-079",
  "name": "مانیتور نمونه اتا ۲۷ اینچ (مدل H79)",
  "price": 12872000,
  "salePrice": 10684000,
  "stock": 21,
  "group": "نمونه",
  "deadline": 1820286000000,
  "permanent": false,
  "color": "#1d4ed8",
  "hue": 51
 },
 {
  "id": "p080",
  "code": "SMP-080",
  "name": "لپ‌تاپ نمونه تتا ۱۶ اینچ (مدل A80)",
  "price": 104959000,
  "salePrice": 92364000,
  "stock": 26,
  "group": "نمونه",
  "deadline": 1813287600000,
  "permanent": false,
  "color": null,
  "hue": 137
 },
 {
  "id": "p081",
  "code": "SMP-081",
  "name": "تلویزیون نمونه کاپا ۴۳ اینچ (مدل B81)",
  "price": 16255000,
  "salePrice": 15442000,
  "stock": 35,
  "group": "نمونه",
  "deadline": 1803099600000,
  "permanent": false,
  "color": "#e5e7eb",
  "hue": 74
 },
 {
  "id": "p082",
  "code": "SMP-082",
  "name": "مانیتور نمونه لامبدا ۲۷ اینچ (مدل C82)",
  "price": 9269000,
  "salePrice": 8806000,
  "stock": 2,
  "group": "نمونه",
  "deadline": 1821265200000,
  "permanent": false,
  "color": null,
  "hue": 349
 },
 {
  "id": "p083",
  "code": "SMP-083",
  "name": "لپ‌تاپ نمونه میو ۱۶ اینچ (مدل D83)",
  "price": 116271000,
  "salePrice": 91854000,
  "stock": 18,
  "group": "نمونه",
  "deadline": 1804179600000,
  "permanent": false,
  "color": "#1d4ed8",
  "hue": 201
 },
 {
  "id": "p084",
  "code": "SMP-084",
  "name": "تلویزیون نمونه آلفا ۴۳ اینچ (مدل E84)",
  "price": 63269000,
  "salePrice": 57575000,
  "stock": 2,
  "group": "نمونه",
  "deadline": 1800903600000,
  "permanent": false,
  "color": "#9ca3af",
  "hue": 353
 },
 {
  "id": "p085",
  "code": "SMP-085",
  "name": "مانیتور نمونه بتا ۲۷ اینچ (مدل F85)",
  "price": 13085000,
  "salePrice": 13085000,
  "stock": 1,
  "group": "نمونه",
  "deadline": null,
  "permanent": false,
  "color": "#9ca3af",
  "hue": 255
 },
 {
  "id": "p086",
  "code": "SMP-086",
  "name": "لپ‌تاپ نمونه گاما ۱۶ اینچ (مدل G86)",
  "price": 105642000,
  "salePrice": 103529000,
  "stock": 18,
  "group": "نمونه",
  "deadline": 1803063600000,
  "permanent": false,
  "color": null,
  "hue": 67
 }
];
export const modules: LandingModule[] = [
 {
  "id": "m1",
  "order": 1,
  "source": "SlideBanner",
  "kind": "hero",
  "banners": [
   {
    "id": "b0",
    "title": "ارسال سریع به سراسر کشور",
    "href": "",
    "hue": 8
   },
   {
    "id": "b1",
    "title": "ضمانت اصالت کالا",
    "href": "",
    "hue": 87
   },
   {
    "id": "b2",
    "title": "تخفیف‌های شگفت‌انگیز",
    "href": "",
    "hue": 223
   },
   {
    "id": "b3",
    "title": "خرید اقساطی ساده",
    "href": "",
    "hue": 254
   },
   {
    "id": "b4",
    "title": "جدیدترین محصولات",
    "href": "",
    "hue": 252
   },
   {
    "id": "b5",
    "title": "پرفروش‌ترین‌های این ماه",
    "href": "",
    "hue": 116
   },
   {
    "id": "b6",
    "title": "هدیه ویژه خرید اول",
    "href": "",
    "hue": 323
   },
   {
    "id": "b7",
    "title": "مقایسه و انتخاب هوشمند",
    "href": "",
    "hue": 185
   },
   {
    "id": "b8",
    "title": "گارانتی معتبر",
    "href": "",
    "hue": 153
   },
   {
    "id": "b9",
    "title": "فروش ویژه فصل",
    "href": "",
    "hue": 204
   },
   {
    "id": "b10",
    "title": "پیشنهاد ویژه آخر هفته",
    "href": "",
    "hue": 270
   }
  ],
  "columns": 11,
  "title": null
 },
 {
  "id": "m2",
  "order": 2,
  "source": "CircleCategories",
  "kind": "circles",
  "banners": [
   {
    "id": "b0",
    "title": "گوشی موبایل",
    "href": "",
    "hue": 133
   },
   {
    "id": "b1",
    "title": "لپ‌تاپ",
    "href": "",
    "hue": 354
   },
   {
    "id": "b2",
    "title": "هندزفری",
    "href": "",
    "hue": 264
   },
   {
    "id": "b3",
    "title": "ساعت هوشمند",
    "href": "",
    "hue": 241
   },
   {
    "id": "b4",
    "title": "پاوربانک",
    "href": "",
    "hue": 144
   },
   {
    "id": "b5",
    "title": "لوازم آشپزخانه",
    "href": "",
    "hue": 172
   },
   {
    "id": "b6",
    "title": "ابزار برقی",
    "href": "",
    "hue": 70
   },
   {
    "id": "b7",
    "title": "تلویزیون",
    "href": "",
    "hue": 200
   },
   {
    "id": "b8",
    "title": "کنسول بازی",
    "href": "",
    "hue": 265
   },
   {
    "id": "b9",
    "title": "دوربین",
    "href": "",
    "hue": 188
   },
   {
    "id": "b10",
    "title": "شارژر",
    "href": "",
    "hue": 309
   },
   {
    "id": "b11",
    "title": "لوازم خانگی",
    "href": "",
    "hue": 354
   },
   {
    "id": "b12",
    "title": "گوشی موبایل",
    "href": "",
    "hue": 223
   },
   {
    "id": "b13",
    "title": "لپ‌تاپ",
    "href": "",
    "hue": 306
   },
   {
    "id": "b14",
    "title": "هندزفری",
    "href": "",
    "hue": 114
   },
   {
    "id": "b15",
    "title": "ساعت هوشمند",
    "href": "",
    "hue": 324
   },
   {
    "id": "b16",
    "title": "پاوربانک",
    "href": "",
    "hue": 283
   },
   {
    "id": "b17",
    "title": "لوازم آشپزخانه",
    "href": "",
    "hue": 142
   },
   {
    "id": "b18",
    "title": "ابزار برقی",
    "href": "",
    "hue": 298
   },
   {
    "id": "b19",
    "title": "تلویزیون",
    "href": "",
    "hue": 112
   },
   {
    "id": "b20",
    "title": "کنسول بازی",
    "href": "",
    "hue": 254
   },
   {
    "id": "b21",
    "title": "دوربین",
    "href": "",
    "hue": 108
   },
   {
    "id": "b22",
    "title": "شارژر",
    "href": "",
    "hue": 310
   },
   {
    "id": "b23",
    "title": "لوازم خانگی",
    "href": "",
    "hue": 206
   },
   {
    "id": "b24",
    "title": "گوشی موبایل",
    "href": "",
    "hue": 134
   },
   {
    "id": "b25",
    "title": "لپ‌تاپ",
    "href": "",
    "hue": 342
   },
   {
    "id": "b26",
    "title": "هندزفری",
    "href": "",
    "hue": 30
   },
   {
    "id": "b27",
    "title": "ساعت هوشمند",
    "href": "",
    "hue": 51
   },
   {
    "id": "b28",
    "title": "پاوربانک",
    "href": "",
    "hue": 230
   },
   {
    "id": "b29",
    "title": "لوازم آشپزخانه",
    "href": "",
    "hue": 176
   },
   {
    "id": "b30",
    "title": "ابزار برقی",
    "href": "",
    "hue": 234
   },
   {
    "id": "b31",
    "title": "تلویزیون",
    "href": "",
    "hue": 95
   },
   {
    "id": "b32",
    "title": "کنسول بازی",
    "href": "",
    "hue": 93
   }
  ],
  "columns": 33,
  "title": null
 },
 {
  "id": "m3",
  "order": 3,
  "source": "SpecialEventCarousel",
  "kind": "carousel",
  "title": "تکنو تایم",
  "href": "",
  "productIds": [
   "p001",
   "p002",
   "p003",
   "p004",
   "p005",
   "p006",
   "p007",
   "p008",
   "p009",
   "p010"
  ],
  "variant": "technoTime"
 },
 {
  "id": "m4",
  "order": 4,
  "source": "ProductTechnoOffBanner",
  "kind": "carousel",
  "title": "تکنوآف",
  "href": "",
  "productIds": [
   "p011",
   "p012",
   "p013",
   "p014",
   "p015",
   "p016",
   "p017",
   "p018",
   "p019",
   "p020"
  ],
  "variant": "technoOff",
  "banners": [
   {
    "id": "b0",
    "title": "",
    "href": "",
    "hue": 258
   }
  ]
 },
 {
  "id": "m5",
  "order": 5,
  "source": "SingleTopCarousel",
  "kind": "carousel",
  "title": "پرچمداران هوشمند",
  "href": "",
  "productIds": [
   "p021",
   "p022",
   "p023",
   "p024",
   "p025",
   "p026",
   "p027",
   "p028",
   "p029",
   "p030"
  ],
  "variant": "default"
 },
 {
  "id": "m8",
  "order": 8,
  "source": "CenterTwinBanners",
  "kind": "bannerRow",
  "banners": [
   {
    "id": "b0",
    "title": "مقایسه و انتخاب هوشمند",
    "href": "",
    "hue": 225
   }
  ],
  "columns": 1,
  "title": null
 },
 {
  "id": "m9",
  "order": 9,
  "source": "CircleCenterBanners",
  "kind": "circles",
  "banners": [
   {
    "id": "b0",
    "title": "گوشی موبایل",
    "href": "",
    "hue": 160
   },
   {
    "id": "b1",
    "title": "لپ‌تاپ",
    "href": "",
    "hue": 298
   },
   {
    "id": "b2",
    "title": "هندزفری",
    "href": "",
    "hue": 141
   },
   {
    "id": "b3",
    "title": "ساعت هوشمند",
    "href": "",
    "hue": 265
   },
   {
    "id": "b4",
    "title": "پاوربانک",
    "href": "",
    "hue": 95
   },
   {
    "id": "b5",
    "title": "لوازم آشپزخانه",
    "href": "",
    "hue": 305
   },
   {
    "id": "b6",
    "title": "ابزار برقی",
    "href": "",
    "hue": 107
   },
   {
    "id": "b7",
    "title": "تلویزیون",
    "href": "",
    "hue": 248
   },
   {
    "id": "b8",
    "title": "کنسول بازی",
    "href": "",
    "hue": 235
   },
   {
    "id": "b9",
    "title": "دوربین",
    "href": "",
    "hue": 326
   },
   {
    "id": "b10",
    "title": "شارژر",
    "href": "",
    "hue": 123
   }
  ],
  "columns": 11,
  "title": null
 },
 {
  "id": "m10",
  "order": 10,
  "source": "FirstCenterCarousel",
  "kind": "carousel",
  "title": "لپ‌تاپ‌ها",
  "href": "",
  "productIds": [
   "p031",
   "p032",
   "p033",
   "p034",
   "p035",
   "p036",
   "p037",
   "p038",
   "p039",
   "p040"
  ],
  "variant": "default"
 },
 {
  "id": "m12",
  "order": 12,
  "source": "CircleDownBanners",
  "kind": "circles",
  "banners": [
   {
    "id": "b0",
    "title": "گوشی موبایل",
    "href": "",
    "hue": 172
   },
   {
    "id": "b1",
    "title": "لپ‌تاپ",
    "href": "",
    "hue": 269
   },
   {
    "id": "b2",
    "title": "هندزفری",
    "href": "",
    "hue": 78
   },
   {
    "id": "b3",
    "title": "ساعت هوشمند",
    "href": "",
    "hue": 268
   },
   {
    "id": "b4",
    "title": "پاوربانک",
    "href": "",
    "hue": 250
   },
   {
    "id": "b5",
    "title": "لوازم آشپزخانه",
    "href": "",
    "hue": 250
   },
   {
    "id": "b6",
    "title": "ابزار برقی",
    "href": "",
    "hue": 14
   }
  ],
  "columns": 7,
  "title": null
 },
 {
  "id": "m13",
  "order": 13,
  "source": "SingleFullWidthBanner",
  "kind": "fullBanner",
  "banners": [
   {
    "id": "b0",
    "title": "ضمانت اصالت کالا",
    "href": "",
    "hue": 125
   }
  ],
  "columns": 1,
  "title": null
 },
 {
  "id": "m14",
  "order": 14,
  "source": "FirstDownCarousel",
  "kind": "carousel",
  "title": "لوازم خانگی",
  "href": "",
  "productIds": [
   "p041",
   "p042",
   "p043",
   "p044",
   "p045",
   "p046",
   "p047",
   "p048",
   "p049",
   "p050"
  ],
  "variant": "default"
 },
 {
  "id": "m15",
  "order": 15,
  "source": "SecondDownCarousel",
  "kind": "carousel",
  "title": "لوازم جانبی منتخب",
  "href": "",
  "productIds": [
   "p051",
   "p052",
   "p053",
   "p054",
   "p055",
   "p056",
   "p057",
   "p058",
   "p059",
   "p060"
  ],
  "variant": "default"
 },
 {
  "id": "m16",
  "order": 16,
  "source": "DownFullWidthBanner",
  "kind": "fullBanner",
  "banners": [
   {
    "id": "b0",
    "title": "جدیدترین محصولات",
    "href": "",
    "hue": 288
   }
  ],
  "columns": 1,
  "title": null
 },
 {
  "id": "m17",
  "order": 17,
  "source": "BrandBanners",
  "kind": "brands",
  "banners": [
   {
    "id": "b0",
    "title": "آلفا",
    "href": "",
    "hue": 268
   },
   {
    "id": "b1",
    "title": "بتا",
    "href": "",
    "hue": 68
   },
   {
    "id": "b2",
    "title": "گاما",
    "href": "",
    "hue": 78
   },
   {
    "id": "b3",
    "title": "دلتا",
    "href": "",
    "hue": 242
   },
   {
    "id": "b4",
    "title": "سیگما",
    "href": "",
    "hue": 40
   },
   {
    "id": "b5",
    "title": "امگا",
    "href": "",
    "hue": 176
   },
   {
    "id": "b6",
    "title": "زتا",
    "href": "",
    "hue": 309
   },
   {
    "id": "b7",
    "title": "اتا",
    "href": "",
    "hue": 34
   },
   {
    "id": "b8",
    "title": "تتا",
    "href": "",
    "hue": 22
   },
   {
    "id": "b9",
    "title": "کاپا",
    "href": "",
    "hue": 337
   },
   {
    "id": "b10",
    "title": "لامبدا",
    "href": "",
    "hue": 36
   },
   {
    "id": "b11",
    "title": "میو",
    "href": "",
    "hue": 127
   },
   {
    "id": "b12",
    "title": "نیو",
    "href": "",
    "hue": 159
   },
   {
    "id": "b13",
    "title": "ایکس",
    "href": "",
    "hue": 3
   },
   {
    "id": "b14",
    "title": "اُمیکرون",
    "href": "",
    "hue": 44
   },
   {
    "id": "b15",
    "title": "پای",
    "href": "",
    "hue": 355
   },
   {
    "id": "b16",
    "title": "رو",
    "href": "",
    "hue": 8
   },
   {
    "id": "b17",
    "title": "تاو",
    "href": "",
    "hue": 172
   },
   {
    "id": "b18",
    "title": "فی",
    "href": "",
    "hue": 308
   },
   {
    "id": "b19",
    "title": "کای",
    "href": "",
    "hue": 125
   }
  ],
  "columns": 20,
  "title": "برندهای منتخب"
 },
 {
  "id": "m18",
  "order": 18,
  "source": "ArticleBanners",
  "kind": "articles",
  "banners": [
   {
    "id": "b0",
    "title": "راهنمای انتخاب گوشی موبایل",
    "href": "",
    "hue": 73
   },
   {
    "id": "b1",
    "title": "راهنمای انتخاب لپ‌تاپ",
    "href": "",
    "hue": 47
   },
   {
    "id": "b2",
    "title": "راهنمای انتخاب هندزفری",
    "href": "",
    "hue": 22
   },
   {
    "id": "b3",
    "title": "راهنمای انتخاب ساعت هوشمند",
    "href": "",
    "hue": 234
   },
   {
    "id": "b4",
    "title": "راهنمای انتخاب پاوربانک",
    "href": "",
    "hue": 162
   },
   {
    "id": "b5",
    "title": "راهنمای انتخاب لوازم خانگی",
    "href": "",
    "hue": 206
   },
   {
    "id": "b6",
    "title": "راهنمای انتخاب ابزار برقی",
    "href": "",
    "hue": 59
   },
   {
    "id": "b7",
    "title": "راهنمای انتخاب تلویزیون",
    "href": "",
    "hue": 314
   },
   {
    "id": "b8",
    "title": "راهنمای انتخاب مانیتور",
    "href": "",
    "hue": 319
   },
   {
    "id": "b9",
    "title": "راهنمای انتخاب شارژر",
    "href": "",
    "hue": 292
   },
   {
    "id": "b10",
    "title": "راهنمای انتخاب تبلت",
    "href": "",
    "hue": 105
   }
  ],
  "columns": 11,
  "title": "از وبلاگ"
 },
 {
  "id": "m20",
  "order": 20,
  "source": "CenterTripletBanners",
  "kind": "bannerRow",
  "banners": [
   {
    "id": "b0",
    "title": "گارانتی معتبر",
    "href": "",
    "hue": 343
   },
   {
    "id": "b1",
    "title": "فروش ویژه فصل",
    "href": "",
    "hue": 248
   },
   {
    "id": "b2",
    "title": "پیشنهاد ویژه آخر هفته",
    "href": "",
    "hue": 16
   }
  ],
  "columns": 3,
  "title": null
 },
 {
  "id": "m21",
  "order": 21,
  "source": "FirstTwinBanners",
  "kind": "bannerRow",
  "banners": [
   {
    "id": "b0",
    "title": "فروش ویژه فصل",
    "href": "",
    "hue": 165
   },
   {
    "id": "b1",
    "title": "پیشنهاد ویژه آخر هفته",
    "href": "",
    "hue": 136
   }
  ],
  "columns": 2,
  "title": null
 },
 {
  "id": "m22",
  "order": 22,
  "source": "SecondTwinBanners",
  "kind": "bannerRow",
  "banners": [
   {
    "id": "b0",
    "title": "پیشنهاد ویژه آخر هفته",
    "href": "",
    "hue": 101
   },
   {
    "id": "b1",
    "title": "ارسال سریع به سراسر کشور",
    "href": "",
    "hue": 274
   }
  ],
  "columns": 2,
  "title": null
 },
 {
  "id": "m23",
  "order": 23,
  "source": "ThirdTwinBanners",
  "kind": "bannerRow",
  "banners": [
   {
    "id": "b0",
    "title": "ارسال سریع به سراسر کشور",
    "href": "",
    "hue": 28
   },
   {
    "id": "b1",
    "title": "ضمانت اصالت کالا",
    "href": "",
    "hue": 76
   }
  ],
  "columns": 2,
  "title": null
 },
 {
  "id": "m28",
  "order": 28,
  "source": "SpecialCarousel",
  "kind": "carousel",
  "title": "پیشنهادهای ویژه",
  "href": "",
  "productIds": [
   "p061",
   "p062",
   "p063",
   "p064",
   "p065",
   "p066",
   "p067",
   "p068"
  ],
  "variant": "default"
 },
 {
  "id": "m29",
  "order": 29,
  "source": "SecondTripletBanners",
  "kind": "bannerRow",
  "banners": [
   {
    "id": "b0",
    "title": "هدیه ویژه خرید اول",
    "href": "",
    "hue": 236
   },
   {
    "id": "b1",
    "title": "مقایسه و انتخاب هوشمند",
    "href": "",
    "hue": 269
   },
   {
    "id": "b2",
    "title": "گارانتی معتبر",
    "href": "",
    "hue": 103
   }
  ],
  "columns": 3,
  "title": null
 },
 {
  "id": "m31",
  "order": 31,
  "source": "AnotherCarousel1",
  "kind": "carousel",
  "title": "ابزارآلات",
  "href": "",
  "productIds": [
   "p069",
   "p070",
   "p071",
   "p072",
   "p073",
   "p074",
   "p075",
   "p076",
   "p077",
   "p078"
  ],
  "variant": "default"
 },
 {
  "id": "m32",
  "order": 32,
  "source": "upperLeftTwinBanners",
  "kind": "bannerRow",
  "banners": [
   {
    "id": "b0",
    "title": "فروش ویژه فصل",
    "href": "",
    "hue": 198
   }
  ],
  "columns": 1,
  "title": null
 },
 {
  "id": "m33",
  "order": 33,
  "source": "ThirdDownCarousel",
  "kind": "carousel",
  "title": "کامپیوتر و تجهیزات",
  "href": "",
  "productIds": [
   "p079",
   "p080",
   "p081",
   "p082",
   "p083",
   "p084",
   "p085",
   "p086"
  ],
  "variant": "default"
 }
];
export const footerGroups: FooterGroup[] = [
 {
  "title": "دسترسی سریع",
  "links": [
   {
    "name": "صفحه اصلی",
    "href": ""
   },
   {
    "name": "دسته‌بندی‌ها",
    "href": ""
   },
   {
    "name": "پیشنهادهای ویژه",
    "href": ""
   },
   {
    "name": "جدیدترین‌ها",
    "href": ""
   },
   {
    "name": "برندها",
    "href": ""
   },
   {
    "name": "وبلاگ",
    "href": ""
   },
   {
    "name": "مقایسه کالا",
    "href": ""
   },
   {
    "name": "علاقه‌مندی‌ها",
    "href": ""
   },
   {
    "name": "سبد خرید",
    "href": ""
   },
   {
    "name": "جستجو",
    "href": ""
   }
  ]
 },
 {
  "title": "پرفروش‌ترین محصولات",
  "links": [
   {
    "name": "گوشی موبایل",
    "href": ""
   },
   {
    "name": "لپ‌تاپ",
    "href": ""
   },
   {
    "name": "هندزفری",
    "href": ""
   },
   {
    "name": "ساعت هوشمند",
    "href": ""
   },
   {
    "name": "پاوربانک",
    "href": ""
   },
   {
    "name": "شارژر",
    "href": ""
   },
   {
    "name": "تلویزیون",
    "href": ""
   },
   {
    "name": "مانیتور",
    "href": ""
   },
   {
    "name": "ابزار برقی",
    "href": ""
   },
   {
    "name": "لوازم خانگی",
    "href": ""
   }
  ]
 },
 {
  "title": "درباره پروژه",
  "links": [
   {
    "name": "معرفی پروژه",
    "href": ""
   },
   {
    "name": "اهداف آموزشی",
    "href": ""
   },
   {
    "name": "معماری",
    "href": ""
   },
   {
    "name": "نیازمندی‌ها",
    "href": ""
   },
   {
    "name": "آزمون‌ها",
    "href": ""
   },
   {
    "name": "محدودیت‌ها",
    "href": ""
   },
   {
    "name": "مجوز",
    "href": ""
   }
  ]
 },
 {
  "title": "پیش از خرید",
  "links": [
   {
    "name": "راهنمای خرید",
    "href": ""
   },
   {
    "name": "روش‌های پرداخت",
    "href": ""
   },
   {
    "name": "هزینه ارسال",
    "href": ""
   },
   {
    "name": "ضمانت اصالت",
    "href": ""
   },
   {
    "name": "سوالات متداول",
    "href": ""
   },
   {
    "name": "تماس با ما",
    "href": ""
   }
  ]
 },
 {
  "title": "پس از خرید",
  "links": [
   {
    "name": "رهگیری سفارش",
    "href": ""
   },
   {
    "name": "مرجوعی کالا",
    "href": ""
   },
   {
    "name": "گارانتی",
    "href": ""
   },
   {
    "name": "پشتیبانی",
    "href": ""
   },
   {
    "name": "ثبت شکایت",
    "href": ""
   }
  ]
 },
 {
  "title": "قوانین و مقررات",
  "links": [
   {
    "name": "شرایط استفاده",
    "href": ""
   },
   {
    "name": "حریم خصوصی",
    "href": ""
   },
   {
    "name": "قوانین مرجوعی",
    "href": ""
   },
   {
    "name": "اعلان آموزشی",
    "href": ""
   }
  ]
 }
];
export const footerSocial: FooterLink[] = [
 {
  "name": "اینستاگرام (نمونه)",
  "href": "https://example.com/instagram"
 },
 {
  "name": "تلگرام (نمونه)",
  "href": "https://example.com/telegram"
 },
 {
  "name": "آپارات (نمونه)",
  "href": "https://example.com/aparat"
 },
 {
  "name": "یوتیوب (نمونه)",
  "href": "https://example.com/youtube"
 }
];
export const footerContact: ContactGroup[] = [
 {
  "title": "تلفن",
  "items": [
   {
    "name": "021-12345678",
    "href": "tel:02112345678"
   },
   {
    "name": "021-23456789",
    "href": "tel:02123456789"
   },
   {
    "name": "021-34567890",
    "href": "tel:02134567890"
   }
  ]
 },
 {
  "title": "ایمیل",
  "items": [
   {
    "name": "example@example.test",
    "href": "mailto:example@example.test"
   }
  ]
 }
];
export const footerLogos: FooterLink[] = [
 {
  "name": "سرویس نمونه 1",
  "href": "https://example.com/service-1"
 },
 {
  "name": "سرویس نمونه 2",
  "href": "https://example.com/service-2"
 },
 {
  "name": "سرویس نمونه 3",
  "href": "https://example.com/service-3"
 }
];
export const categories: NavCategory[] = [
 {
  "title": "گوشی موبایل و تجهیزات",
  "href": ""
 },
 {
  "title": "لپ تاپ و تجهیزات",
  "href": ""
 },
 {
  "title": "تبلت و تجهیزات",
  "href": ""
 },
 {
  "title": "هدفون و هندزفری",
  "href": ""
 },
 {
  "title": "ساعت و بند هوشمند",
  "href": ""
 },
 {
  "title": "لوازم خانگی",
  "href": ""
 },
 {
  "title": "خانه و آشپزخانه",
  "href": ""
 },
 {
  "title": "طلا، نقره و ساعت",
  "href": ""
 },
 {
  "title": "کامپیوتر و ماشین اداری",
  "href": ""
 },
 {
  "title": "شبکه و ارتباطات",
  "href": ""
 },
 {
  "title": "صوتی تصویری",
  "href": ""
 },
 {
  "title": "گیمینگ",
  "href": ""
 },
 {
  "title": "زیبایی و سلامت",
  "href": ""
 },
 {
  "title": "لوازم جانبی دیجیتال",
  "href": ""
 },
 {
  "title": "ابزارآلات و تجهیزات",
  "href": ""
 },
 {
  "title": "کالای برق",
  "href": ""
 },
 {
  "title": "ورزش و سفر",
  "href": ""
 },
 {
  "title": "فرهنگ و هنر",
  "href": ""
 },
 {
  "title": "سیم کارت",
  "href": ""
 },
 {
  "title": "کالاهای استوک",
  "href": ""
 },
 {
  "title": "کارت هدیه",
  "href": ""
 },
 {
  "title": "خودرو و موتورسیکلت",
  "href": ""
 }
];
