 import React, { useState, useMemo, useRef, useEffect } from "react";
import {
  ComposedChart, Area, Line, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ReferenceLine, ResponsiveContainer, BarChart, Cell, PieChart, Pie,
} from "recharts";

if ("serviceWorker" in navigator) {
window.addEventListener("load", () => {
navigator.serviceWorker.register("/sw.js");
});
}

/* ================================================================
   ML INVESTMENTS — v5 "Atlas"
   White canvas · sapphire accent · country landscape wallpaper ·
   global city search · 12-language interface · FX converter ·
   itemized taxes & licenses with sources · live-portal links ·
   embedded nearby-services maps · multilingual AI concierge.

   Data honesty: presets are documented estimates with named
   sources; live feeds (rates, FX, listings) can't run in a
   client-only app — every preset is editable and portal links
   lead to real, verified listing data.
   Security: 100% local computation, no accounts, no storage,
   clamped numbers, sanitized text, validated URLs, sandboxed
   iframes, capped chat, rel=noopener everywhere.
   ================================================================ */

/* ---------------- i18n ---------------- */
const LANGS = [
  ["en", "English"], ["fr", "Français"], ["es", "Español"], ["pt", "Português"],
  ["de", "Deutsch"], ["it", "Italiano"], ["zh", "中文"], ["ja", "日本語"],
  ["ko", "한국어"], ["ar", "العربية"], ["hi", "हिन्दी"], ["ru", "Русский"],
];
const I18N = {
  en: {
    prop: "Property", ana: "Analyze", calc: "Calculators", cmp: "Compare",
    searchPh: "Search a city or country where foreigners can buy…",
    heroT: "Where in the world will you invest?",
    heroS: "Start with a city — the market, taxes, lenders and neighbourhood follow.",
    filters: "Filters", type: "Property type", priceMin: "Min price", priceMax: "Max price",
    yearMin: "Built after", yearMax: "Built before", minBeds: "Min bedrooms", minArea: "Min area",
    listT: "Projects & properties", sampleN: "Illustrative sample projects for this market — open the portals below for live, verified listings.",
    portalsT: "Live listings on trusted portals", load: "Load into analyzer",
    all: "All", house: "House", condo: "Condo", plex: "Plex (2–6 units)", villa: "Villa", commercial: "Commercial", land: "Land",
    locT: "Location & neighbourhood", near: "Services nearby", fullMap: "Open full Google Maps",
    addr: "Street address", cityL: "City", countryL: "Country", hoodL: "Neighborhood",
    galT: "Gallery", findImg: "Find photos on Google Images",
    charT: "Characteristics", askT: "Asking structure", brokT: "Broker / contractor",
    cityT: "City snapshot", demoT: "Area demographics", taxT: "Taxes & licenses, itemized", finT: "Financing",
    run: "Run the numbers", save: "Save to comparison",
    withM: "With mortgage", cashP: "Cash purchase",
    kCash: "Cash down required", kPay: "Monthly payment", kCF: "Cash flow / month", kBal: "Balance at end of term",
    c1: "Mortgage payment", c2: "Transfer taxes, licenses & costs", c3: "Borrowing capacity",
    cmpT: "The verdict", addA: "Add another property", noCmp: "Nothing to compare yet", startP: "Start with a property",
    chatT: "Maison — investment concierge", chatPh: "Ask anything about this market…",
    chatD: "AI guidance, not financial or legal advice.", send: "Send", thinking: "Thinking…",
    priv: "Private", fx: "Currency", amount: "Amount", from: "From", to: "To",
    rateN: "Indicative rate — edit it with today's rate from your bank or xe.com.",
    total: "Total", mo: "/mo", verdict: "best per metric · highlighted column leads overall", remove: "remove",
  },
  fr: {
    prop: "Propriété", ana: "Analyser", calc: "Calculatrices", cmp: "Comparer",
    searchPh: "Cherchez une ville ou un pays ouvert aux acheteurs étrangers…",
    heroT: "Où dans le monde allez-vous investir ?",
    heroS: "Commencez par une ville — le marché, les taxes, les banques et le quartier suivent.",
    filters: "Filtres", type: "Type de propriété", priceMin: "Prix min", priceMax: "Prix max",
    yearMin: "Construit après", yearMax: "Construit avant", minBeds: "Chambres min", minArea: "Surface min",
    listT: "Projets et propriétés", sampleN: "Exemples illustratifs pour ce marché — ouvrez les portails ci-dessous pour des annonces réelles et vérifiées.",
    portalsT: "Annonces réelles sur des portails reconnus", load: "Charger dans l'analyseur",
    all: "Tous", house: "Maison", condo: "Condo", plex: "Plex (2–6 logements)", villa: "Villa", commercial: "Commercial", land: "Terrain",
    locT: "Localisation et quartier", near: "Services à proximité", fullMap: "Ouvrir Google Maps",
    addr: "Adresse", cityL: "Ville", countryL: "Pays", hoodL: "Quartier",
    galT: "Galerie", findImg: "Chercher des photos sur Google Images",
    charT: "Caractéristiques", askT: "Structure du prix", brokT: "Courtier / entrepreneur",
    cityT: "Aperçu de la ville", demoT: "Démographie du secteur", taxT: "Taxes et licences, détaillées", finT: "Financement",
    run: "Calculer la rentabilité", save: "Sauvegarder pour comparer",
    withM: "Avec hypothèque", cashP: "Achat comptant",
    kCash: "Mise de fonds requise", kPay: "Paiement mensuel", kCF: "Flux de trésorerie / mois", kBal: "Solde à la fin du terme",
    c1: "Paiement hypothécaire", c2: "Droits de mutation, licences et frais", c3: "Capacité d'emprunt",
    cmpT: "Le verdict", addA: "Ajouter une propriété", noCmp: "Rien à comparer pour l'instant", startP: "Commencer avec une propriété",
    chatT: "Maison — concierge d'investissement", chatPh: "Posez vos questions sur ce marché…",
    chatD: "Conseils IA, pas un avis financier ou juridique.", send: "Envoyer", thinking: "Réflexion…",
    priv: "Privé", fx: "Devises", amount: "Montant", from: "De", to: "Vers",
    rateN: "Taux indicatif — remplacez-le par le taux du jour de votre banque ou xe.com.",
    total: "Total", mo: "/mois", verdict: "meilleur par critère · la colonne surlignée mène au global", remove: "retirer",
  },
  es: {
    prop: "Propiedad", ana: "Analizar", calc: "Calculadoras", cmp: "Comparar",
    searchPh: "Busca una ciudad o país abierto a compradores extranjeros…",
    heroT: "¿En qué parte del mundo vas a invertir?",
    heroS: "Empieza por una ciudad — el mercado, los impuestos, los bancos y el barrio vienen después.",
    filters: "Filtros", type: "Tipo de propiedad", priceMin: "Precio mín", priceMax: "Precio máx",
    yearMin: "Construido después de", yearMax: "Construido antes de", minBeds: "Habitaciones mín", minArea: "Superficie mín",
    listT: "Proyectos y propiedades", sampleN: "Ejemplos ilustrativos de este mercado — abre los portales de abajo para anuncios reales y verificados.",
    portalsT: "Anuncios reales en portales de confianza", load: "Cargar en el analizador",
    all: "Todos", house: "Casa", condo: "Condominio", plex: "Plex (2–6 unidades)", villa: "Villa", commercial: "Comercial", land: "Terreno",
    locT: "Ubicación y vecindario", near: "Servicios cercanos", fullMap: "Abrir Google Maps",
    addr: "Dirección", cityL: "Ciudad", countryL: "País", hoodL: "Barrio",
    galT: "Galería", findImg: "Buscar fotos en Google Imágenes",
    charT: "Características", askT: "Estructura del precio", brokT: "Agente / contratista",
    cityT: "Panorama de la ciudad", demoT: "Demografía de la zona", taxT: "Impuestos y licencias, detallados", finT: "Financiamiento",
    run: "Calcular los números", save: "Guardar para comparar",
    withM: "Con hipoteca", cashP: "Compra al contado",
    kCash: "Pago inicial requerido", kPay: "Pago mensual", kCF: "Flujo de caja / mes", kBal: "Saldo al final del plazo",
    c1: "Pago hipotecario", c2: "Impuestos de transferencia, licencias y costos", c3: "Capacidad de endeudamiento",
    cmpT: "El veredicto", addA: "Agregar otra propiedad", noCmp: "Nada que comparar todavía", startP: "Empezar con una propiedad",
    chatT: "Maison — conserje de inversión", chatPh: "Pregunta lo que quieras sobre este mercado…",
    chatD: "Orientación de IA, no asesoría financiera ni legal.", send: "Enviar", thinking: "Pensando…",
    priv: "Privado", fx: "Divisas", amount: "Monto", from: "De", to: "A",
    rateN: "Tasa indicativa — reemplázala con la tasa del día de tu banco o xe.com.",
    total: "Total", mo: "/mes", verdict: "mejor por métrica · la columna resaltada lidera en general", remove: "quitar",
  },
  pt: {
    prop: "Imóvel", ana: "Analisar", calc: "Calculadoras", cmp: "Comparar",
    searchPh: "Pesquise uma cidade ou país aberto a compradores estrangeiros…",
    heroT: "Em que parte do mundo você vai investir?",
    heroS: "Comece por uma cidade — o mercado, os impostos, os bancos e o bairro vêm a seguir.",
    filters: "Filtros", type: "Tipo de imóvel", priceMin: "Preço mín", priceMax: "Preço máx",
    yearMin: "Construído depois de", yearMax: "Construído antes de", minBeds: "Quartos mín", minArea: "Área mín",
    listT: "Projetos e imóveis", sampleN: "Exemplos ilustrativos deste mercado — abra os portais abaixo para anúncios reais e verificados.",
    portalsT: "Anúncios reais em portais confiáveis", load: "Carregar no analisador",
    all: "Todos", house: "Casa", condo: "Condomínio", plex: "Plex (2–6 unidades)", villa: "Vila", commercial: "Comercial", land: "Terreno",
    locT: "Localização e vizinhança", near: "Serviços próximos", fullMap: "Abrir Google Maps",
    addr: "Endereço", cityL: "Cidade", countryL: "País", hoodL: "Bairro",
    galT: "Galeria", findImg: "Buscar fotos no Google Imagens",
    charT: "Características", askT: "Estrutura do preço", brokT: "Corretor / construtor",
    cityT: "Panorama da cidade", demoT: "Demografia da área", taxT: "Impostos e licenças, detalhados", finT: "Financiamento",
    run: "Calcular os números", save: "Salvar para comparar",
    withM: "Com hipoteca", cashP: "Compra à vista",
    kCash: "Entrada necessária", kPay: "Pagamento mensal", kCF: "Fluxo de caixa / mês", kBal: "Saldo no fim do prazo",
    c1: "Pagamento da hipoteca", c2: "Impostos de transferência, licenças e custos", c3: "Capacidade de crédito",
    cmpT: "O veredito", addA: "Adicionar outro imóvel", noCmp: "Nada para comparar ainda", startP: "Começar com um imóvel",
    chatT: "Maison — concierge de investimento", chatPh: "Pergunte qualquer coisa sobre este mercado…",
    chatD: "Orientação por IA, não é aconselhamento financeiro ou jurídico.", send: "Enviar", thinking: "Pensando…",
    priv: "Privado", fx: "Moedas", amount: "Valor", from: "De", to: "Para",
    rateN: "Taxa indicativa — substitua pela taxa do dia do seu banco ou xe.com.",
    total: "Total", mo: "/mês", verdict: "melhor por métrica · a coluna destacada lidera no geral", remove: "remover",
  },
  de: {
    prop: "Immobilie", ana: "Analysieren", calc: "Rechner", cmp: "Vergleichen",
    searchPh: "Stadt oder Land suchen, in dem Ausländer kaufen dürfen…",
    heroT: "Wo auf der Welt werden Sie investieren?",
    heroS: "Beginnen Sie mit einer Stadt — Markt, Steuern, Banken und Umgebung folgen.",
    filters: "Filter", type: "Immobilientyp", priceMin: "Preis min", priceMax: "Preis max",
    yearMin: "Baujahr ab", yearMax: "Baujahr bis", minBeds: "Zimmer min", minArea: "Fläche min",
    listT: "Projekte & Immobilien", sampleN: "Illustrative Beispielobjekte für diesen Markt — echte, geprüfte Angebote über die Portale unten.",
    portalsT: "Echte Angebote auf bekannten Portalen", load: "In den Analyzer laden",
    all: "Alle", house: "Haus", condo: "Eigentumswohnung", plex: "Mehrfamilienhaus (2–6)", villa: "Villa", commercial: "Gewerbe", land: "Grundstück",
    locT: "Lage & Umgebung", near: "Services in der Nähe", fullMap: "Google Maps öffnen",
    addr: "Adresse", cityL: "Stadt", countryL: "Land", hoodL: "Viertel",
    galT: "Galerie", findImg: "Fotos in Google Bilder suchen",
    charT: "Merkmale", askT: "Preisstruktur", brokT: "Makler / Bauunternehmer",
    cityT: "Stadtüberblick", demoT: "Demografie der Gegend", taxT: "Steuern & Lizenzen, aufgeschlüsselt", finT: "Finanzierung",
    run: "Zahlen berechnen", save: "Zum Vergleich speichern",
    withM: "Mit Hypothek", cashP: "Barkauf",
    kCash: "Erforderliches Eigenkapital", kPay: "Monatliche Rate", kCF: "Cashflow / Monat", kBal: "Restschuld am Laufzeitende",
    c1: "Hypothekenrate", c2: "Grunderwerbsteuer, Lizenzen & Kosten", c3: "Kreditkapazität",
    cmpT: "Das Urteil", addA: "Weitere Immobilie hinzufügen", noCmp: "Noch nichts zu vergleichen", startP: "Mit einer Immobilie beginnen",
    chatT: "Maison — Investment-Concierge", chatPh: "Fragen Sie alles über diesen Markt…",
    chatD: "KI-Hinweise, keine Finanz- oder Rechtsberatung.", send: "Senden", thinking: "Denke nach…",
    priv: "Privat", fx: "Währungen", amount: "Betrag", from: "Von", to: "Nach",
    rateN: "Richtwert — ersetzen Sie ihn durch den Tageskurs Ihrer Bank oder xe.com.",
    total: "Gesamt", mo: "/Monat", verdict: "beste je Kennzahl · die markierte Spalte führt insgesamt", remove: "entfernen",
  },
  it: {
    prop: "Immobile", ana: "Analizza", calc: "Calcolatori", cmp: "Confronta",
    searchPh: "Cerca una città o un paese aperto agli acquirenti stranieri…",
    heroT: "In quale parte del mondo investirai?",
    heroS: "Parti da una città — mercato, tasse, banche e quartiere seguono.",
    filters: "Filtri", type: "Tipo di immobile", priceMin: "Prezzo min", priceMax: "Prezzo max",
    yearMin: "Costruito dopo il", yearMax: "Costruito prima del", minBeds: "Camere min", minArea: "Superficie min",
    listT: "Progetti e immobili", sampleN: "Esempi illustrativi per questo mercato — apri i portali qui sotto per annunci reali e verificati.",
    portalsT: "Annunci reali su portali affidabili", load: "Carica nell'analizzatore",
    all: "Tutti", house: "Casa", condo: "Appartamento", plex: "Plex (2–6 unità)", villa: "Villa", commercial: "Commerciale", land: "Terreno",
    locT: "Posizione e quartiere", near: "Servizi vicini", fullMap: "Apri Google Maps",
    addr: "Indirizzo", cityL: "Città", countryL: "Paese", hoodL: "Quartiere",
    galT: "Galleria", findImg: "Cerca foto su Google Immagini",
    charT: "Caratteristiche", askT: "Struttura del prezzo", brokT: "Agente / costruttore",
    cityT: "Panoramica della città", demoT: "Demografia della zona", taxT: "Tasse e licenze, dettagliate", finT: "Finanziamento",
    run: "Calcola i numeri", save: "Salva per confrontare",
    withM: "Con mutuo", cashP: "Acquisto in contanti",
    kCash: "Anticipo richiesto", kPay: "Rata mensile", kCF: "Flusso di cassa / mese", kBal: "Saldo a fine periodo",
    c1: "Rata del mutuo", c2: "Imposte di trasferimento, licenze e costi", c3: "Capacità di indebitamento",
    cmpT: "Il verdetto", addA: "Aggiungi un altro immobile", noCmp: "Ancora nulla da confrontare", startP: "Inizia con un immobile",
    chatT: "Maison — concierge d'investimento", chatPh: "Chiedi qualsiasi cosa su questo mercato…",
    chatD: "Indicazioni IA, non consulenza finanziaria o legale.", send: "Invia", thinking: "Sto pensando…",
    priv: "Privato", fx: "Valute", amount: "Importo", from: "Da", to: "A",
    rateN: "Tasso indicativo — sostituiscilo con il tasso del giorno della tua banca o xe.com.",
    total: "Totale", mo: "/mese", verdict: "migliore per metrica · la colonna evidenziata guida nel complesso", remove: "rimuovi",
  },
  zh: {
    prop: "房产", ana: "分析", calc: "计算器", cmp: "对比",
    searchPh: "搜索允许外国人购房的城市或国家…",
    heroT: "您想在世界的哪里投资？",
    heroS: "从一座城市开始——市场、税费、银行与社区信息随之而来。",
    filters: "筛选", type: "房产类型", priceMin: "最低价格", priceMax: "最高价格",
    yearMin: "建于（之后）", yearMax: "建于（之前）", minBeds: "最少卧室", minArea: "最小面积",
    listT: "项目与房源", sampleN: "以下为该市场的示例项目——请通过下方门户网站查看真实、经核实的房源。",
    portalsT: "可信门户网站上的真实房源", load: "载入分析器",
    all: "全部", house: "独栋住宅", condo: "公寓", plex: "多户住宅（2–6户）", villa: "别墅", commercial: "商业地产", land: "土地",
    locT: "位置与社区", near: "周边服务", fullMap: "打开谷歌地图",
    addr: "街道地址", cityL: "城市", countryL: "国家", hoodL: "社区",
    galT: "图库", findImg: "在谷歌图片中查找照片",
    charT: "房产特征", askT: "价格构成", brokT: "经纪人 / 承建商",
    cityT: "城市概览", demoT: "区域人口统计", taxT: "税费与许可（逐项）", finT: "融资",
    run: "计算收益", save: "保存以便对比",
    withM: "贷款购买", cashP: "全款购买",
    kCash: "所需首付", kPay: "月供", kCF: "每月现金流", kBal: "期末剩余贷款",
    c1: "房贷月供", c2: "过户税、许可与费用", c3: "借贷能力",
    cmpT: "对比结论", addA: "添加另一处房产", noCmp: "暂无可对比的房产", startP: "从一处房产开始",
    chatT: "Maison — 投资顾问", chatPh: "询问有关该市场的任何问题…",
    chatD: "AI 参考信息，不构成财务或法律建议。", send: "发送", thinking: "思考中…",
    priv: "隐私", fx: "货币", amount: "金额", from: "从", to: "到",
    rateN: "参考汇率——请用您银行或 xe.com 的当日汇率替换。",
    total: "总计", mo: "/月", verdict: "各指标最佳 · 高亮列综合领先", remove: "移除",
  },
  ja: {
    prop: "物件", ana: "分析", calc: "計算ツール", cmp: "比較",
    searchPh: "外国人が購入できる都市・国を検索…",
    heroT: "世界のどこに投資しますか？",
    heroS: "まずは都市から——市場、税金、銀行、周辺情報が続きます。",
    filters: "絞り込み", type: "物件タイプ", priceMin: "最低価格", priceMax: "最高価格",
    yearMin: "築年（以降）", yearMax: "築年（以前）", minBeds: "最少寝室数", minArea: "最小面積",
    listT: "プロジェクトと物件", sampleN: "この市場のサンプル物件です。実際の掲載情報は下のポータルサイトでご確認ください。",
    portalsT: "信頼できるポータルの実物件", load: "分析ツールに読み込む",
    all: "すべて", house: "一戸建て", condo: "マンション", plex: "集合住宅（2〜6戸）", villa: "ヴィラ", commercial: "商業用", land: "土地",
    locT: "立地と周辺環境", near: "周辺サービス", fullMap: "Googleマップを開く",
    addr: "住所", cityL: "都市", countryL: "国", hoodL: "地区",
    galT: "ギャラリー", findImg: "Google画像で写真を探す",
    charT: "物件の特徴", askT: "価格の内訳", brokT: "仲介業者 / 施工会社",
    cityT: "都市の概況", demoT: "地域の人口統計", taxT: "税金・許認可の内訳", finT: "融資",
    run: "収支を計算", save: "比較リストに保存",
    withM: "ローン利用", cashP: "現金購入",
    kCash: "必要頭金", kPay: "月々の支払い", kCF: "月間キャッシュフロー", kBal: "期間終了時の残債",
    c1: "住宅ローン返済額", c2: "移転税・許認可・諸費用", c3: "借入可能額",
    cmpT: "総合判定", addA: "物件を追加", noCmp: "比較する物件がありません", startP: "物件から始める",
    chatT: "Maison — 投資コンシェルジュ", chatPh: "この市場について何でも質問…",
    chatD: "AIによる参考情報であり、金融・法律の助言ではありません。", send: "送信", thinking: "考え中…",
    priv: "プライバシー", fx: "通貨", amount: "金額", from: "から", to: "へ",
    rateN: "参考レート——銀行または xe.com の当日レートに置き換えてください。",
    total: "合計", mo: "/月", verdict: "指標ごとの最優秀 · ハイライト列が総合首位", remove: "削除",
  },
  ko: {
    prop: "매물", ana: "분석", calc: "계산기", cmp: "비교",
    searchPh: "외국인이 매입 가능한 도시나 국가 검색…",
    heroT: "세계 어디에 투자하시겠습니까?",
    heroS: "도시부터 시작하세요 — 시장, 세금, 은행, 주변 정보가 이어집니다.",
    filters: "필터", type: "매물 유형", priceMin: "최소 가격", priceMax: "최대 가격",
    yearMin: "준공 이후", yearMax: "준공 이전", minBeds: "최소 침실", minArea: "최소 면적",
    listT: "프로젝트 및 매물", sampleN: "이 시장의 예시 매물입니다 — 실제 검증된 매물은 아래 포털에서 확인하세요.",
    portalsT: "신뢰할 수 있는 포털의 실제 매물", load: "분석기에 불러오기",
    all: "전체", house: "단독주택", condo: "콘도", plex: "다세대(2–6세대)", villa: "빌라", commercial: "상업용", land: "토지",
    locT: "위치 및 주변 환경", near: "주변 서비스", fullMap: "Google 지도 열기",
    addr: "주소", cityL: "도시", countryL: "국가", hoodL: "동네",
    galT: "갤러리", findImg: "Google 이미지에서 사진 찾기",
    charT: "매물 특징", askT: "가격 구성", brokT: "중개인 / 시공사",
    cityT: "도시 개요", demoT: "지역 인구 통계", taxT: "세금 및 인허가 내역", finT: "금융",
    run: "수익 계산", save: "비교함에 저장",
    withM: "대출 이용", cashP: "현금 매입",
    kCash: "필요 계약금", kPay: "월 상환액", kCF: "월 현금 흐름", kBal: "만기 시 잔액",
    c1: "주택담보대출 상환액", c2: "취득세·인허가·비용", c3: "대출 가능 금액",
    cmpT: "종합 평가", addA: "매물 추가", noCmp: "아직 비교할 매물이 없습니다", startP: "매물부터 시작하기",
    chatT: "Maison — 투자 컨시어지", chatPh: "이 시장에 대해 무엇이든 물어보세요…",
    chatD: "AI 참고 정보이며 금융·법률 자문이 아닙니다.", send: "보내기", thinking: "생각 중…",
    priv: "개인정보", fx: "환율", amount: "금액", from: "부터", to: "까지",
    rateN: "참고 환율 — 은행 또는 xe.com의 당일 환율로 수정하세요.",
    total: "합계", mo: "/월", verdict: "지표별 최고 · 강조된 열이 종합 1위", remove: "삭제",
  },
  ar: {
    prop: "العقار", ana: "تحليل", calc: "الحاسبات", cmp: "مقارنة",
    searchPh: "ابحث عن مدينة أو دولة يمكن للأجانب الشراء فيها…",
    heroT: "أين في العالم ستستثمر؟",
    heroS: "ابدأ بمدينة — يتبعها السوق والضرائب والبنوك والحي.",
    filters: "التصفية", type: "نوع العقار", priceMin: "أدنى سعر", priceMax: "أعلى سعر",
    yearMin: "بُني بعد", yearMax: "بُني قبل", minBeds: "أدنى عدد غرف", minArea: "أدنى مساحة",
    listT: "المشاريع والعقارات", sampleN: "أمثلة توضيحية لهذا السوق — افتح البوابات أدناه لعروض حقيقية وموثّقة.",
    portalsT: "عروض حقيقية على بوابات موثوقة", load: "تحميل في المحلّل",
    all: "الكل", house: "منزل", condo: "شقة", plex: "مبنى (2–6 وحدات)", villa: "فيلا", commercial: "تجاري", land: "أرض",
    locT: "الموقع والحي", near: "الخدمات القريبة", fullMap: "فتح خرائط Google",
    addr: "العنوان", cityL: "المدينة", countryL: "الدولة", hoodL: "الحي",
    galT: "المعرض", findImg: "ابحث عن صور في Google",
    charT: "المواصفات", askT: "هيكل السعر", brokT: "الوسيط / المقاول",
    cityT: "لمحة عن المدينة", demoT: "التركيبة السكانية للمنطقة", taxT: "الضرائب والتراخيص بالتفصيل", finT: "التمويل",
    run: "احسب الأرقام", save: "احفظ للمقارنة",
    withM: "بالرهن العقاري", cashP: "شراء نقدي",
    kCash: "الدفعة الأولى المطلوبة", kPay: "القسط الشهري", kCF: "التدفق النقدي / شهر", kBal: "الرصيد في نهاية المدة",
    c1: "قسط الرهن العقاري", c2: "ضرائب النقل والتراخيص والتكاليف", c3: "القدرة على الاقتراض",
    cmpT: "الحكم النهائي", addA: "أضف عقارًا آخر", noCmp: "لا يوجد ما يُقارن بعد", startP: "ابدأ بعقار",
    chatT: "Maison — مستشار الاستثمار", chatPh: "اسأل أي شيء عن هذا السوق…",
    chatD: "إرشادات ذكاء اصطناعي، وليست استشارة مالية أو قانونية.", send: "إرسال", thinking: "أفكر…",
    priv: "الخصوصية", fx: "العملات", amount: "المبلغ", from: "من", to: "إلى",
    rateN: "سعر استرشادي — استبدله بسعر اليوم من بنكك أو xe.com.",
    total: "الإجمالي", mo: "/شهر", verdict: "الأفضل حسب كل مؤشر · العمود المميز يتصدر إجمالاً", remove: "إزالة",
  },
  hi: {
    prop: "संपत्ति", ana: "विश्लेषण", calc: "कैलकुलेटर", cmp: "तुलना",
    searchPh: "ऐसा शहर या देश खोजें जहाँ विदेशी खरीद सकते हैं…",
    heroT: "दुनिया में आप कहाँ निवेश करेंगे?",
    heroS: "एक शहर से शुरू करें — बाज़ार, कर, बैंक और मोहल्ले की जानकारी साथ आएगी।",
    filters: "फ़िल्टर", type: "संपत्ति का प्रकार", priceMin: "न्यूनतम कीमत", priceMax: "अधिकतम कीमत",
    yearMin: "निर्माण वर्ष (बाद)", yearMax: "निर्माण वर्ष (पहले)", minBeds: "न्यूनतम बेडरूम", minArea: "न्यूनतम क्षेत्रफल",
    listT: "प्रोजेक्ट और संपत्तियाँ", sampleN: "इस बाज़ार के उदाहरण मात्र — वास्तविक, सत्यापित लिस्टिंग के लिए नीचे दिए पोर्टल खोलें।",
    portalsT: "विश्वसनीय पोर्टलों पर वास्तविक लिस्टिंग", load: "विश्लेषक में लोड करें",
    all: "सभी", house: "मकान", condo: "कोंडो", plex: "प्लेक्स (2–6 इकाइयाँ)", villa: "विला", commercial: "व्यावसायिक", land: "भूमि",
    locT: "स्थान और मोहल्ला", near: "आस-पास की सेवाएँ", fullMap: "Google Maps खोलें",
    addr: "पता", cityL: "शहर", countryL: "देश", hoodL: "मोहल्ला",
    galT: "गैलरी", findImg: "Google Images पर फ़ोटो खोजें",
    charT: "विशेषताएँ", askT: "मूल्य संरचना", brokT: "ब्रोकर / ठेकेदार",
    cityT: "शहर की झलक", demoT: "क्षेत्र की जनसांख्यिकी", taxT: "कर और लाइसेंस, विस्तार से", finT: "वित्तपोषण",
    run: "गणना करें", save: "तुलना हेतु सहेजें",
    withM: "गिरवी (मॉर्गेज) सहित", cashP: "नकद खरीद",
    kCash: "आवश्यक डाउन पेमेंट", kPay: "मासिक किस्त", kCF: "मासिक नकदी प्रवाह", kBal: "अवधि के अंत में शेष",
    c1: "मॉर्गेज किस्त", c2: "हस्तांतरण कर, लाइसेंस व लागतें", c3: "ऋण क्षमता",
    cmpT: "निर्णय", addA: "एक और संपत्ति जोड़ें", noCmp: "अभी तुलना के लिए कुछ नहीं", startP: "संपत्ति से शुरू करें",
    chatT: "Maison — निवेश सहायक", chatPh: "इस बाज़ार के बारे में कुछ भी पूछें…",
    chatD: "एआई मार्गदर्शन, वित्तीय या कानूनी सलाह नहीं।", send: "भेजें", thinking: "सोच रहा हूँ…",
    priv: "गोपनीयता", fx: "मुद्राएँ", amount: "राशि", from: "से", to: "तक",
    rateN: "सांकेतिक दर — इसे अपने बैंक या xe.com की आज की दर से बदलें।",
    total: "कुल", mo: "/माह", verdict: "प्रत्येक मीट्रिक में सर्वश्रेष्ठ · हाइलाइट किया कॉलम कुल मिलाकर आगे", remove: "हटाएँ",
  },
  ru: {
    prop: "Объект", ana: "Анализ", calc: "Калькуляторы", cmp: "Сравнение",
    searchPh: "Найдите город или страну, где иностранцы могут покупать…",
    heroT: "Где в мире вы будете инвестировать?",
    heroS: "Начните с города — рынок, налоги, банки и район подтянутся следом.",
    filters: "Фильтры", type: "Тип недвижимости", priceMin: "Мин. цена", priceMax: "Макс. цена",
    yearMin: "Построен после", yearMax: "Построен до", minBeds: "Мин. спален", minArea: "Мин. площадь",
    listT: "Проекты и объекты", sampleN: "Иллюстративные примеры для этого рынка — реальные проверенные объявления откройте на порталах ниже.",
    portalsT: "Реальные объявления на проверенных порталах", load: "Загрузить в анализатор",
    all: "Все", house: "Дом", condo: "Квартира", plex: "Плекс (2–6 квартир)", villa: "Вилла", commercial: "Коммерческая", land: "Участок",
    locT: "Расположение и район", near: "Сервисы рядом", fullMap: "Открыть Google Карты",
    addr: "Адрес", cityL: "Город", countryL: "Страна", hoodL: "Район",
    galT: "Галерея", findImg: "Найти фото в Google Картинках",
    charT: "Характеристики", askT: "Структура цены", brokT: "Брокер / подрядчик",
    cityT: "Обзор города", demoT: "Демография района", taxT: "Налоги и лицензии, по пунктам", finT: "Финансирование",
    run: "Посчитать", save: "Сохранить для сравнения",
    withM: "С ипотекой", cashP: "Покупка за наличные",
    kCash: "Необходимый первый взнос", kPay: "Ежемесячный платёж", kCF: "Денежный поток / мес.", kBal: "Остаток долга в конце срока",
    c1: "Платёж по ипотеке", c2: "Налоги на переход права, лицензии и расходы", c3: "Кредитоспособность",
    cmpT: "Вердикт", addA: "Добавить ещё объект", noCmp: "Пока нечего сравнивать", startP: "Начать с объекта",
    chatT: "Maison — инвестиционный консьерж", chatPh: "Спросите что угодно об этом рынке…",
    chatD: "Подсказки ИИ, не финансовая и не юридическая консультация.", send: "Отправить", thinking: "Думаю…",
    priv: "Приватность", fx: "Валюты", amount: "Сумма", from: "Из", to: "В",
    rateN: "Ориентировочный курс — замените его сегодняшним курсом вашего банка или xe.com.",
    total: "Итого", mo: "/мес.", verdict: "лучший по метрике · выделенная колонка лидирует в целом", remove: "убрать",
  },
};

/* ---------------- theme: white + sapphire ---------------- */
const YEAR = new Date().getFullYear();
const C = {
  bg: "#FFFFFF", surface: "#F6F8FB", card: "rgba(255,255,255,0.92)",
  border: "#E3E9F2", borderD: "#CBD6E4",
  ink: "#0A2540", navy: "#0A2540", sub: "#51637A", faint: "#8CA0B6",
  sapphire: "#1E56C8", sapphireDeep: "#123A8F", soft: "#EDF3FE",
  violet: "#6D5AE0", violetSoft: "#F1EEFD", teal: "#0C8C7D", amber: "#C08A2D", sky: "#E9F2FF", champ: "#C2A15E",
  green: "#0E7A55", greenSoft: "#EAF7F1", red: "#B3261E", redSoft: "#FDEEED",
};

/* ---------------- security hardening ---------------- */
const LIM = {
  money: { min: 0, max: 1e11 }, pct: { min: 0, max: 100 }, rate: { min: 0, max: 40 },
  years: { min: 1, max: 40 }, small: { min: 0, max: 1000 }, dim: { min: 0, max: 1e7 },
  text: 90, url: 300, long: 600, chat: 800, chatTurns: 14,
};
const clamp = (v, { min, max }) => { const n = Number(v); return isFinite(n) ? Math.min(max, Math.max(min, n)) : min; };
const sanitize = (s, len = LIM.text) => String(s).replace(/[<>{}`\\\u0000-\u001F]/g, "").slice(0, len);
const safeUrl = (s) => {
  const t = sanitize(s, LIM.url).trim();
  if (!t) return "";
  const u = /^https?:\/\//i.test(t) ? t : `https://${t}`;
  try { const parsed = new URL(u); return ["http:", "https:"].includes(parsed.protocol) ? parsed.href : ""; } catch { return ""; }
};
const gmaps = (q) => `https://www.google.com/maps/search/${encodeURIComponent(sanitize(q, 200))}`;
const gmapsEmbed = (q, hl, sat) => `https://maps.google.com/maps?q=${encodeURIComponent(sanitize(q, 200))}&t=${sat ? "k" : "m"}&z=${sat ? 17 : 14}&output=embed&hl=${hl || "en"}`;
const hashStr = (s) => { let h = 0; for (let i = 0; i < s.length; i++) { h = (h * 31 + s.charCodeAt(i)) >>> 0; } return h; };

/* ---------------- world markets (foreigner-accessible) ---------------- */
const MARKETS = {
  "United States": { cur: "USD", sym: "$", minDown: 20, tt: 1.1, notaryPct: 0.3, pm2: 3200, kw: "new-york,manhattan", banks: [{ n: "Rocket Mortgage", r: 6.55 }, { n: "Bank of America", r: 6.6 }, { n: "Chase", r: 6.65 }], own: "Open to foreigners nationwide.", cities: ["Miami", "New York", "Austin", "Orlando", "Los Angeles", "Chicago", "Houston", "Tampa", "Phoenix", "Seattle"] },
  Canada: { cur: "CAD", sym: "$", minDown: 20, tt: 1.5, notaryPct: 0.4, pm2: 5200, kw: "toronto,skyline", banks: [{ n: "BMO", r: 4.74 }, { n: "RBC", r: 4.79 }, { n: "TD", r: 4.84 }], own: "Federal ban on most foreign residential purchases in force — verify exemptions before offering.", cities: ["Montréal", "Toronto", "Vancouver", "Calgary", "Québec City", "Ottawa", "Halifax", "Edmonton"] },
  Mexico: { cur: "MXN", sym: "$", minDown: 20, tt: 3.0, notaryPct: 1.4, pm2: 32000, kw: "cancun,beach", banks: [{ n: "BBVA México", r: 10.4 }, { n: "HSBC MX", r: 10.5 }], own: "Free inland; near coasts/borders via fideicomiso (bank trust).", cities: ["Mexico City", "Cancún", "Playa del Carmen", "Tulum", "Mérida", "Puerto Vallarta", "Los Cabos", "Guadalajara"] },
  "Dominican Republic": { cur: "DOP", sym: "RD$", minDown: 20, tt: 3.0, notaryPct: 1.0, pm2: 100000, kw: "punta-cana,beach", banks: [{ n: "Banreservas", r: 10.9 }, { n: "APAP", r: 11.25 }, { n: "Banco Popular", r: 11.5 }], own: "Fully open; CONFOTUR projects carry tax exemptions.", cities: ["Santo Domingo", "Punta Cana", "Santiago", "Las Terrenas", "Puerto Plata", "Bávaro", "Cap Cana", "Sosúa", "Cabarete", "La Romana"] },
  Panama: { cur: "USD", sym: "$", minDown: 30, tt: 2.0, notaryPct: 0.5, pm2: 1900, kw: "panama-city,skyline", banks: [{ n: "Banco General", r: 6.25 }, { n: "Banistmo", r: 6.5 }], own: "Fully open; titled property = same rights as citizens.", cities: ["Panama City", "Coronado", "Boquete", "Bocas del Toro"] },
  "Costa Rica": { cur: "USD", sym: "$", minDown: 35, tt: 1.5, notaryPct: 1.25, pm2: 1800, kw: "costa-rica,beach", banks: [{ n: "BAC Credomatic", r: 8.5 }, { n: "Banco Nacional", r: 9.0 }], own: "Fully open; beachfront concession zones have special rules.", cities: ["San José", "Tamarindo", "Jacó", "Nosara", "Santa Teresa"] },
  Colombia: { cur: "COP", sym: "$", minDown: 30, tt: 1.0, notaryPct: 0.54, pm2: 6500000, kw: "medellin,city", banks: [{ n: "Bancolombia", r: 12.5 }, { n: "Davivienda", r: 12.9 }], own: "Fully open to foreigners.", cities: ["Medellín", "Bogotá", "Cartagena", "Cali", "Santa Marta"] },
  Brazil: { cur: "BRL", sym: "R$", minDown: 30, tt: 3.0, notaryPct: 1.5, pm2: 9000, kw: "rio-de-janeiro", banks: [{ n: "Caixa", r: 10.5 }, { n: "Itaú", r: 11.2 }], own: "Open; rural/border land restricted.", cities: ["São Paulo", "Rio de Janeiro", "Florianópolis", "Fortaleza", "Salvador"] },
  Chile: { cur: "CLP", sym: "$", minDown: 20, tt: 0.8, notaryPct: 0.6, pm2: 2700000, kw: "santiago,chile,andes", banks: [{ n: "Banco de Chile", r: 4.6 }, { n: "Santander CL", r: 4.7 }], own: "Fully open (border zones restricted).", cities: ["Santiago", "Viña del Mar", "Valparaíso", "Puerto Varas"] },
  Uruguay: { cur: "USD", sym: "$", minDown: 30, tt: 2.0, notaryPct: 3.0, pm2: 2800, kw: "punta-del-este", banks: [{ n: "BROU", r: 6.9 }, { n: "Itaú UY", r: 7.2 }], own: "Fully open, strong legal security.", cities: ["Montevideo", "Punta del Este", "Colonia del Sacramento"] },
  Argentina: { cur: "USD", sym: "$", minDown: 100, tt: 3.6, notaryPct: 2.0, pm2: 2300, kw: "buenos-aires", banks: [{ n: "Cash market (mortgages rare)", r: 0 }], own: "Open; most purchases in USD cash.", cities: ["Buenos Aires", "Mendoza", "Bariloche", "Córdoba"] },
  Peru: { cur: "PEN", sym: "S/", minDown: 20, tt: 3.0, notaryPct: 0.8, pm2: 6400, kw: "lima,peru", banks: [{ n: "BCP", r: 9.9 }, { n: "Interbank", r: 10.3 }], own: "Open (50 km border rule).", cities: ["Lima", "Cusco", "Arequipa"] },
  France: { cur: "EUR", sym: "€", minDown: 10, tt: 5.8, notaryPct: 1.2, pm2: 5000, kw: "paris,eiffel-tower", banks: [{ n: "Crédit Mutuel", r: 3.5 }, { n: "BNP Paribas", r: 3.55 }, { n: "Crédit Agricole", r: 3.6 }], own: "Fully open to foreigners.", cities: ["Paris", "Lyon", "Nice", "Bordeaux", "Toulouse", "Marseille", "Cannes", "Annecy", "Biarritz", "Montpellier"] },
  Spain: { cur: "EUR", sym: "€", minDown: 20, tt: 8.0, notaryPct: 0.8, pm2: 2600, kw: "barcelona,sagrada-familia", banks: [{ n: "Bankinter", r: 3.2 }, { n: "Santander", r: 3.25 }, { n: "CaixaBank", r: 3.3 }], own: "Fully open; NIE number required.", cities: ["Madrid", "Barcelona", "Valencia", "Málaga", "Sevilla", "Alicante", "Marbella", "Palma de Mallorca", "Ibiza", "Tenerife"] },
  Portugal: { cur: "EUR", sym: "€", minDown: 20, tt: 6.5, notaryPct: 1.0, pm2: 2900, kw: "lisbon,portugal", banks: [{ n: "Millennium BCP", r: 3.4 }, { n: "Novo Banco", r: 3.5 }], own: "Fully open to foreigners.", cities: ["Lisbon", "Porto", "Algarve", "Cascais", "Braga", "Funchal (Madeira)", "Lagos"] },
  Italy: { cur: "EUR", sym: "€", minDown: 20, tt: 9.0, notaryPct: 1.5, pm2: 2800, kw: "rome,colosseum", banks: [{ n: "Intesa Sanpaolo", r: 3.4 }, { n: "UniCredit", r: 3.5 }], own: "Open (reciprocity rule).", cities: ["Milan", "Rome", "Florence", "Naples", "Bologna", "Venice", "Lake Como", "Turin"] },
  Germany: { cur: "EUR", sym: "€", minDown: 20, tt: 5.5, notaryPct: 1.5, pm2: 4200, kw: "berlin,brandenburg-gate", banks: [{ n: "ING DiBa", r: 3.45 }, { n: "Commerzbank", r: 3.55 }], own: "Fully open to foreigners.", cities: ["Berlin", "Munich", "Frankfurt", "Hamburg", "Cologne", "Stuttgart", "Leipzig"] },
  "United Kingdom": { cur: "GBP", sym: "£", minDown: 25, tt: 5.0, notaryPct: 0.5, pm2: 4500, kw: "london,big-ben", banks: [{ n: "Nationwide", r: 4.55 }, { n: "HSBC UK", r: 4.6 }], own: "Fully open; extra stamp duty for non-residents.", cities: ["London", "Manchester", "Birmingham", "Leeds", "Liverpool", "Edinburgh", "Glasgow", "Bristol"] },
  Ireland: { cur: "EUR", sym: "€", minDown: 30, tt: 1.0, notaryPct: 1.0, pm2: 4500, kw: "dublin,ireland", banks: [{ n: "AIB", r: 3.95 }, { n: "Bank of Ireland", r: 4.0 }], own: "Fully open to foreigners.", cities: ["Dublin", "Cork", "Galway", "Limerick"] },
  Netherlands: { cur: "EUR", sym: "€", minDown: 10, tt: 10.4, notaryPct: 0.7, pm2: 4800, kw: "amsterdam,canals", banks: [{ n: "ING", r: 3.7 }, { n: "Rabobank", r: 3.8 }], own: "Fully open (10.4% investor transfer tax).", cities: ["Amsterdam", "Rotterdam", "The Hague", "Utrecht"] },
  Belgium: { cur: "EUR", sym: "€", minDown: 10, tt: 12.0, notaryPct: 1.2, pm2: 2900, kw: "bruges,belgium", banks: [{ n: "KBC", r: 3.3 }, { n: "Belfius", r: 3.4 }], own: "Fully open to foreigners.", cities: ["Brussels", "Antwerp", "Ghent", "Bruges", "Liège"] },
  Switzerland: { cur: "CHF", sym: "CHF", minDown: 20, tt: 2.0, notaryPct: 0.5, pm2: 11000, kw: "switzerland,alps,matterhorn", banks: [{ n: "UBS", r: 1.9 }, { n: "Raiffeisen", r: 2.0 }], own: "Restricted (Lex Koller): non-residents need permits; holiday zones mostly.", cities: ["Geneva", "Zurich", "Verbier", "Lausanne", "Zermatt", "Lugano"] },
  Greece: { cur: "EUR", sym: "€", minDown: 30, tt: 3.1, notaryPct: 1.2, pm2: 2100, kw: "santorini,greece", banks: [{ n: "Eurobank", r: 4.1 }, { n: "Alpha Bank", r: 4.2 }], own: "Open; border/island zones need approval for non-EU.", cities: ["Athens", "Thessaloniki", "Crete", "Santorini", "Mykonos", "Rhodes", "Corfu"] },
  Cyprus: { cur: "EUR", sym: "€", minDown: 30, tt: 4.0, notaryPct: 1.0, pm2: 2300, kw: "cyprus,coast", banks: [{ n: "Bank of Cyprus", r: 4.3 }, { n: "Hellenic Bank", r: 4.4 }], own: "Open; non-EU limited to one property with permit.", cities: ["Limassol", "Paphos", "Larnaca", "Nicosia"] },
  Malta: { cur: "EUR", sym: "€", minDown: 20, tt: 5.0, notaryPct: 1.5, pm2: 2900, kw: "valletta,malta", banks: [{ n: "BOV", r: 3.6 }, { n: "APS Bank", r: 3.7 }], own: "Open via AIP permit outside designated areas.", cities: ["Valletta", "Sliema", "St Julian's", "Gozo"] },
  Poland: { cur: "PLN", sym: "zł", minDown: 20, tt: 2.0, notaryPct: 1.0, pm2: 13000, kw: "krakow,poland", banks: [{ n: "PKO BP", r: 7.2 }, { n: "mBank", r: 7.4 }], own: "Apartments open; land may need MSWiA permit for non-EU.", cities: ["Warsaw", "Kraków", "Gdańsk", "Wrocław", "Poznań"] },
  Czechia: { cur: "CZK", sym: "Kč", minDown: 20, tt: 0.0, notaryPct: 0.8, pm2: 100000, kw: "prague,charles-bridge", banks: [{ n: "Česká spořitelna", r: 4.9 }, { n: "ČSOB", r: 5.0 }], own: "Fully open to foreigners.", cities: ["Prague", "Brno", "Ostrava"] },
  Hungary: { cur: "HUF", sym: "Ft", minDown: 20, tt: 4.0, notaryPct: 1.0, pm2: 950000, kw: "budapest,parliament", banks: [{ n: "OTP Bank", r: 6.5 }, { n: "K&H", r: 6.7 }], own: "Open with local permit for non-EU.", cities: ["Budapest", "Debrecen", "Lake Balaton"] },
  Croatia: { cur: "EUR", sym: "€", minDown: 30, tt: 3.0, notaryPct: 1.2, pm2: 2700, kw: "dubrovnik,croatia", banks: [{ n: "Zagrebačka banka", r: 3.9 }, { n: "PBZ", r: 4.0 }], own: "EU citizens free; others via reciprocity approval.", cities: ["Zagreb", "Split", "Dubrovnik", "Zadar", "Rovinj", "Hvar"] },
  Georgia: { cur: "USD", sym: "$", minDown: 30, tt: 0.0, notaryPct: 0.3, pm2: 1200, kw: "tbilisi,georgia", banks: [{ n: "TBC Bank", r: 8.5 }, { n: "Bank of Georgia", r: 8.8 }], own: "Very open (agricultural land excluded).", cities: ["Tbilisi", "Batumi", "Gudauri"] },
  Turkey: { cur: "USD", sym: "$", minDown: 50, tt: 4.0, notaryPct: 0.5, pm2: 1500, kw: "istanbul,bosphorus", banks: [{ n: "İşbank", r: 30.0 }, { n: "Cash common", r: 0 }], own: "Open to most nationalities (military zones excluded).", cities: ["Istanbul", "Antalya", "Bodrum", "Alanya", "Izmir"] },
  "United Arab Emirates": { cur: "AED", sym: "AED", minDown: 20, tt: 4.0, notaryPct: 0.25, pm2: 14000, kw: "dubai,burj-khalifa", banks: [{ n: "Mashreq", r: 4.35 }, { n: "Emirates NBD", r: 4.49 }], own: "Freehold zones open to all nationalities.", cities: ["Dubai", "Abu Dhabi", "Ras Al Khaimah", "Sharjah"] },
  Qatar: { cur: "QAR", sym: "QR", minDown: 30, tt: 0.25, notaryPct: 0.3, pm2: 11000, kw: "doha,qatar", banks: [{ n: "QNB", r: 5.5 }, { n: "Doha Bank", r: 5.8 }], own: "Designated freehold zones only.", cities: ["Doha (The Pearl)", "Lusail"] },
  Morocco: { cur: "MAD", sym: "DH", minDown: 30, tt: 4.0, notaryPct: 1.0, pm2: 15000, kw: "marrakech,morocco", banks: [{ n: "Attijariwafa", r: 4.9 }, { n: "BMCE", r: 5.1 }], own: "Open (agricultural land excluded).", cities: ["Marrakech", "Casablanca", "Tangier", "Rabat", "Agadir", "Essaouira"] },
  Mauritius: { cur: "USD", sym: "$", minDown: 30, tt: 5.0, notaryPct: 1.0, pm2: 3500, kw: "mauritius,beach", banks: [{ n: "MCB", r: 6.0 }, { n: "SBM", r: 6.3 }], own: "Open via approved schemes (PDS / Smart City).", cities: ["Grand Baie", "Tamarin", "Flic en Flac", "Bel Ombre"] },
  "South Africa": { cur: "ZAR", sym: "R", minDown: 30, tt: 8.0, notaryPct: 1.5, pm2: 23000, kw: "cape-town,table-mountain", banks: [{ n: "Standard Bank", r: 11.0 }, { n: "ABSA", r: 11.25 }], own: "Fully open to foreigners.", cities: ["Cape Town", "Johannesburg", "Durban", "Stellenbosch", "Pretoria"] },
  Japan: { cur: "JPY", sym: "¥", minDown: 30, tt: 3.0, notaryPct: 1.0, pm2: 750000, kw: "japan,mount-fuji", banks: [{ n: "SMBC Trust (Prestia)", r: 1.5 }, { n: "Shinsei", r: 1.7 }], own: "Fully open, freehold, no nationality restrictions.", cities: ["Tokyo", "Osaka", "Niseko", "Kyoto", "Fukuoka", "Okinawa", "Sapporo"] },
  "South Korea": { cur: "KRW", sym: "₩", minDown: 40, tt: 4.0, notaryPct: 0.5, pm2: 13000000, kw: "seoul,korea", banks: [{ n: "KB Kookmin", r: 4.2 }, { n: "Shinhan", r: 4.3 }], own: "Open with reporting requirements.", cities: ["Seoul", "Busan", "Incheon", "Jeju"] },
  Singapore: { cur: "SGD", sym: "S$", minDown: 25, tt: 64.0, notaryPct: 0.4, pm2: 21000, kw: "singapore,marina-bay", banks: [{ n: "DBS", r: 3.0 }, { n: "OCBC", r: 3.1 }], own: "Condos open, but 60% ABSD stamp duty for foreigners (included in tax %).", cities: ["Singapore"] },
  Malaysia: { cur: "MYR", sym: "RM", minDown: 30, tt: 3.0, notaryPct: 1.0, pm2: 9000, kw: "kuala-lumpur,petronas", banks: [{ n: "Maybank", r: 4.4 }, { n: "CIMB", r: 4.5 }], own: "Open above state minimum prices (MM2H friendly).", cities: ["Kuala Lumpur", "Penang", "Johor Bahru", "Langkawi"] },
  Thailand: { cur: "THB", sym: "฿", minDown: 100, tt: 3.3, notaryPct: 0.5, pm2: 115000, kw: "phuket,thailand,beach", banks: [{ n: "UOB Thai (foreigner loans rare)", r: 6.5 }], own: "Condos freehold up to 49% of building; land via leasehold only.", cities: ["Bangkok", "Phuket", "Chiang Mai", "Pattaya", "Koh Samui", "Hua Hin"] },
  Philippines: { cur: "PHP", sym: "₱", minDown: 30, tt: 4.5, notaryPct: 1.0, pm2: 140000, kw: "philippines,palawan", banks: [{ n: "BDO", r: 7.0 }, { n: "BPI", r: 7.2 }], own: "Condos open up to 40% of a project; land reserved for citizens.", cities: ["Manila", "Cebu", "Davao", "Boracay", "Tagaytay"] },
  Indonesia: { cur: "IDR", sym: "Rp", minDown: 100, tt: 5.0, notaryPct: 1.0, pm2: 26000000, kw: "bali,rice-terraces", banks: [{ n: "Cash / leasehold typical", r: 0 }], own: "Foreigners: leasehold or Hak Pakai title only — get local counsel.", cities: ["Bali", "Jakarta", "Ubud", "Canggu", "Lombok"] },
  Vietnam: { cur: "VND", sym: "₫", minDown: 100, tt: 0.5, notaryPct: 0.5, pm2: 62000000, kw: "vietnam,halong-bay", banks: [{ n: "Cash typical", r: 0 }], own: "Condos: 50-yr renewable ownership, 30% building cap.", cities: ["Ho Chi Minh City", "Da Nang", "Hanoi", "Nha Trang", "Hoi An"] },
  Australia: { cur: "AUD", sym: "$", minDown: 30, tt: 5.5, notaryPct: 0.5, pm2: 9500, kw: "sydney,opera-house", banks: [{ n: "CBA", r: 5.9 }, { n: "Westpac", r: 6.0 }], own: "Foreigners: new builds only, FIRB approval + fees required.", cities: ["Sydney", "Melbourne", "Brisbane", "Perth", "Gold Coast", "Adelaide", "Byron Bay"] },
  "New Zealand": { cur: "NZD", sym: "$", minDown: 35, tt: 0.0, notaryPct: 0.4, pm2: 8500, kw: "new-zealand,queenstown", banks: [{ n: "ANZ NZ", r: 5.8 }, { n: "ASB", r: 5.9 }], own: "Most residential closed to foreigners (AU/SG exempt) — verify current rules.", cities: ["Auckland", "Queenstown", "Wellington", "Christchurch", "Wanaka"] },
  "Other (custom)": { cur: "USD", sym: "$", minDown: 20, tt: 2.0, notaryPct: 1.0, pm2: 2000, kw: "landscape,mountains", banks: [{ n: "My bank", r: 6.0 }], own: "Enter local rules manually — foreign-ownership laws vary widely.", cities: [] },
};
const CITY_INDEX = (() => {
  const out = [];
  Object.keys(MARKETS).forEach((country) => {
    if (country === "Other (custom)") return;
    out.push({ city: "", country });
    (MARKETS[country].cities || []).forEach((city) => out.push({ city, country }));
  });
  return out;
})();

/* ---------------- itemized taxes & licenses (documented) ----------------
   n=name · c=cost · v=validity/frequency · d=what it is · s=source · u=official link */
const TAX_SHEETS = {
  "Dominican Republic": [
    { n: "Transfer tax (Impuesto de Transferencia)", c: "3% of DGII-appraised value", v: "One-time, at title transfer", d: "Paid to register the deed in the buyer's name; based on the tax authority's appraisal, not necessarily the contract price.", s: "DGII", u: "https://dgii.gov.do" },
    { n: "Notary & legal fees", c: "≈ 1–1.5% of price", v: "One-time", d: "Deed drafting, due-diligence on the title (Certificado de Título), and registration.", s: "Colegio de Notarios RD", u: "https://dgii.gov.do" },
    { n: "IPI property tax", c: "1% / yr above the exemption threshold (≈ RD$10M, indexed)", v: "Annual", d: "Wealth-style tax on individually-held property value exceeding the indexed exemption.", s: "DGII — IPI", u: "https://dgii.gov.do" },
    { n: "CONFOTUR exemption", c: "0 (benefit)", v: "Up to 15 years", d: "Approved tourism projects are exempt from the 3% transfer tax and IPI — ask the developer for the CONFOTUR resolution number.", s: "Ministry of Tourism / CONFOTUR", u: "https://mitur.gob.do" },
  ],
  Canada: [
    { n: "Land transfer tax", c: "0.5–3% (province) + municipal LTT in Toronto", v: "One-time", d: "Provincial tax on the transfer; Québec's version is the 'taxe de bienvenue'. First-time-buyer rebates don't apply to investors.", s: "Provincial ministries of finance", u: "https://www.ontario.ca/document/land-transfer-tax" },
    { n: "Non-resident rules / foreign-buyer ban", c: "Purchase prohibition (most residential)", v: "In force — check current end date", d: "The federal Prohibition on the Purchase of Residential Property by Non-Canadians Act bans most foreign purchases; exemptions exist (some permits, some areas).", s: "CMHC / Government of Canada", u: "https://www.cmhc-schl.gc.ca" },
    { n: "Notary / legal", c: "≈ CAD 1,200–2,500", v: "One-time", d: "Title search, registration, adjustments.", s: "Provincial bar / Chambre des notaires", u: "https://www.cnq.org" },
    { n: "Short-term rental licence", c: "≈ CAD 50–1,000 by city", v: "Annual renewal", d: "Cities like Vancouver, Toronto and Montréal require registration to rent short-term; many restrict it to principal residences.", s: "Municipal by-laws", u: "https://vancouver.ca/doing-business/short-term-rentals.aspx" },
  ],
  "United States": [
    { n: "Transfer / recording tax", c: "0–2%+ by state & county", v: "One-time", d: "Deed transfer and recording charges; some states (e.g., Texas) have none.", s: "State & county recorders", u: "https://www.usa.gov/state-taxes" },
    { n: "Title insurance & escrow", c: "≈ 0.5–1% of price", v: "One-time", d: "Protects against title defects; standard in US closings.", s: "ALTA", u: "https://www.alta.org" },
    { n: "Property tax", c: "≈ 0.5–2.5% of assessed value", v: "Annual", d: "Set by county; the largest recurring cost — check the parcel's actual bill.", s: "County assessor", u: "https://www.usa.gov/property-taxes" },
    { n: "Rental license / registration", c: "≈ $50–500", v: "Annual or biennial", d: "Many cities require landlord registration and periodic inspections before leasing.", s: "City housing departments", u: "https://www.usa.gov" },
  ],
  France: [
    { n: "Droits de mutation (transfer duties)", c: "≈ 5.8% existing / ≈ 0.7% new build", v: "One-time", d: "The bulk of the famous 'frais de notaire'; new builds pay VAT instead plus reduced duties.", s: "service-public.fr", u: "https://www.service-public.fr/particuliers/vosdroits/F10425" },
    { n: "Notaire fee (émoluments)", c: "≈ 0.8–1.2% (regulated scale)", v: "One-time", d: "State-regulated notary remuneration; the notaire also collects the taxes above.", s: "Notaires de France", u: "https://www.notaires.fr" },
    { n: "Taxe foncière", c: "Varies by commune (often 0.5–1.5% of rental value base)", v: "Annual", d: "Owner's property tax, due every autumn.", s: "impots.gouv.fr", u: "https://www.impots.gouv.fr" },
    { n: "Short-term rental authorization", c: "Registration free; 'changement d'usage' may require compensation", v: "Registration per property; Paris enforces 120-day limit on primary homes", d: "Paris and other tense-zone cities require a registration number and, for secondary homes, a change-of-use authorization.", s: "Mairie de Paris / service-public.fr", u: "https://www.service-public.fr/particuliers/vosdroits/F33175" },
    { n: "DPE energy audit", c: "≈ €100–250", v: "Valid 10 years", d: "Mandatory energy label to sell or rent; poor grades (F/G) face rental restrictions.", s: "ADEME", u: "https://www.ecologie.gouv.fr" },
  ],
  Spain: [
    { n: "ITP transfer tax (resale)", c: "6–11% by region", v: "One-time", d: "Autonomous communities set the rate (Madrid 6%, Catalonia 10%…). New builds pay 10% VAT + ~1.5% AJD instead.", s: "Agencia Tributaria / regional agencies", u: "https://sede.agenciatributaria.gob.es" },
    { n: "Notary + land registry", c: "≈ 1–1.5%", v: "One-time", d: "Regulated notarial deed and Registro de la Propiedad inscription.", s: "Consejo General del Notariado", u: "https://www.notariado.org" },
    { n: "IBI property tax", c: "≈ 0.4–1.1% of cadastral value", v: "Annual", d: "Municipal ownership tax; ask for the last IBI receipt during due diligence.", s: "Municipal tax offices", u: "https://www.catastro.hacienda.gob.es" },
    { n: "Tourist rental licence (VUT)", c: "Free–€400 by region", v: "Often indefinite but quota-limited; Barcelona has suspended new licences", d: "Region-specific licence to rent to tourists; several cities cap or freeze new permits — verify before underwriting Airbnb income.", s: "Regional tourism registries", u: "https://www.idealista.com/news" },
  ],
  Portugal: [
    { n: "IMT transfer tax", c: "Sliding scale up to ≈ 7.5%", v: "One-time", d: "Progressive on price bands; higher flat rate for offshore-company buyers.", s: "Portal das Finanças", u: "https://www.portaldasfinancas.gov.pt" },
    { n: "Stamp duty (Imposto do Selo)", c: "0.8%", v: "One-time", d: "On the deed value, paid at signing.", s: "Portal das Finanças", u: "https://www.portaldasfinancas.gov.pt" },
    { n: "IMI property tax", c: "0.3–0.45% urban", v: "Annual", d: "Municipal tax on the fiscal value (VPT).", s: "Portal das Finanças", u: "https://www.portaldasfinancas.gov.pt" },
    { n: "Alojamento Local (AL) licence", c: "Registration ≈ free–€100", v: "Open-ended but suspended/limited in parts of Lisbon & Porto", d: "Required to rent short-term; containment zones restrict new registrations.", s: "Turismo de Portugal — RNAL", u: "https://www.turismodeportugal.pt" },
  ],
  Mexico: [
    { n: "ISAI acquisition tax", c: "2–4.5% by state", v: "One-time", d: "State transfer tax collected by the notario at closing.", s: "State treasuries", u: "https://www.gob.mx" },
    { n: "Notario público", c: "≈ 1–1.5%", v: "One-time", d: "Mandatory public notary who liquidates taxes and registers the deed.", s: "Colegio Nacional del Notariado", u: "https://www.notariadomexicano.org.mx" },
    { n: "Fideicomiso (coastal trust)", c: "≈ USD 1,500–2,500 setup + USD 500–700 / yr", v: "50 years, renewable", d: "Bank trust letting foreigners hold property in the restricted zone (50 km coast / 100 km borders).", s: "SRE — Secretaría de Relaciones Exteriores", u: "https://www.gob.mx/sre" },
    { n: "Predial property tax", c: "≈ 0.1–0.3% of cadastral value", v: "Annual", d: "Very low municipal tax; discounts for early payment.", s: "Municipal treasuries", u: "https://www.gob.mx" },
  ],
  "United Kingdom": [
    { n: "SDLT stamp duty", c: "Banded + 5% additional-property surcharge + 2% non-resident surcharge", v: "One-time (file within 14 days)", d: "England & NI; Scotland (LBTT) and Wales (LTT) have their own bands.", s: "HMRC", u: "https://www.gov.uk/stamp-duty-land-tax" },
    { n: "Conveyancing solicitor", c: "≈ £1,200–2,500", v: "One-time", d: "Searches, contracts, Land Registry registration.", s: "Law Society", u: "https://www.gov.uk/government/organisations/land-registry" },
    { n: "Landlord licence (selective/HMO)", c: "≈ £500–1,000", v: "Typically 5 years", d: "Many councils require a licence to let; HMOs (shared houses) always need one.", s: "gov.uk — local councils", u: "https://www.gov.uk/renting-out-a-property" },
    { n: "Council tax", c: "Band-based, ≈ £1,000–4,000 / yr", v: "Annual", d: "Usually paid by the tenant when let, by the owner when vacant.", s: "gov.uk", u: "https://www.gov.uk/council-tax" },
  ],
  "United Arab Emirates": [
    { n: "DLD transfer fee (Dubai)", c: "4% + AED 580 admin", v: "One-time", d: "Dubai Land Department fee, usually split or negotiated with the seller.", s: "Dubai Land Department", u: "https://dubailand.gov.ae" },
    { n: "Trustee office fee", c: "AED 2,100–4,200", v: "One-time", d: "Registration trustee processing at transfer.", s: "DLD", u: "https://dubailand.gov.ae" },
    { n: "Holiday-home permit (DTCM)", c: "≈ AED 370–1,200 / unit", v: "1 year, renewable", d: "Required to list on Airbnb/Booking in Dubai; operator or owner-operator models.", s: "Dubai Economy & Tourism", u: "https://www.dubaidet.gov.ae" },
    { n: "Service charges", c: "≈ AED 10–30 / sq ft", v: "Annual", d: "Building maintenance fees set per project — verify the RERA service-charge index.", s: "RERA", u: "https://dubailand.gov.ae" },
  ],
  Japan: [
    { n: "Registration & licence tax", c: "≈ 2% (title) + 0.4% (mortgage)", v: "One-time", d: "Paid at registration by the judicial scrivener.", s: "National Tax Agency", u: "https://www.nta.go.jp" },
    { n: "Real-estate acquisition tax", c: "≈ 3–4% of assessed value", v: "One-time (billed months later)", d: "Prefectural tax that surprises many buyers — budget for the delayed bill.", s: "Prefectural tax offices", u: "https://www.nta.go.jp" },
    { n: "Fixed-asset & city-planning tax", c: "≈ 1.4% + 0.3% of assessed value", v: "Annual", d: "The main recurring holding tax.", s: "Municipal offices", u: "https://www.soumu.go.jp" },
    { n: "Minpaku (short-stay) notification", c: "Free–¥20,000", v: "Annual reporting; 180-night/yr cap", d: "Private-lodging law allows short-term rental up to 180 nights with notification; hotel licence needed beyond.", s: "MLIT — Minpaku portal", u: "https://www.mlit.go.jp/kankocho/minpaku/" },
  ],
  Australia: [
    { n: "Stamp duty + foreign surcharge", c: "≈ 4–6% + 7–8% foreign surcharge (state)", v: "One-time", d: "Each state sets both the base duty and the foreign-purchaser surcharge.", s: "State revenue offices", u: "https://www.revenue.nsw.gov.au" },
    { n: "FIRB application fee", c: "Tiered — from ≈ AUD 14,700 (higher bands above AUD 1M)", v: "Per application, one-time", d: "Foreign buyers must get Foreign Investment Review Board approval and are generally limited to new dwellings.", s: "FIRB", u: "https://firb.gov.au" },
    { n: "Council rates & land tax", c: "Rates ≈ AUD 1,500–3,500 / yr; land tax state-based + foreign owner surcharges", v: "Annual", d: "Absentee-owner surcharges apply in several states.", s: "State revenue offices", u: "https://www.sro.vic.gov.au" },
  ],
  Thailand: [
    { n: "Transfer fee", c: "2% of registered value", v: "One-time", d: "Land Department fee, often split 50/50 by negotiation.", s: "Department of Lands", u: "https://www.dol.go.th" },
    { n: "Specific business tax OR stamp duty", c: "3.3% (if seller held <5 yrs) or 0.5%", v: "One-time", d: "Seller-side by law but priced into deals.", s: "Revenue Department", u: "https://www.rd.go.th" },
    { n: "Foreign-quota certificate (condos)", c: "Bank FET letter — minor fees", v: "One-time per purchase", d: "Funds must arrive from abroad in foreign currency; the bank's FET letter proves eligibility for the 49% foreign quota.", s: "Bank of Thailand", u: "https://www.bot.or.th" },
    { n: "Leasehold registration (land)", c: "1.1% of total lease value", v: "Lease max 30 yrs (renewable by contract)", d: "Foreigners can't own land; registered leases are the standard structure.", s: "Department of Lands", u: "https://www.dol.go.th" },
  ],
};
const genericTaxSheet = (country) => {
  const m = MARKETS[country];
  return [
    { n: "Transfer / acquisition tax", c: `≈ ${m.tt}% of price`, v: "One-time", d: "Registration of the deed with the land registry; the rate is set nationally or regionally.", s: "National land registry / tax authority", u: gmaps(`land registry ${country}`) },
    { n: "Notary / legal", c: `≈ ${m.notaryPct}%`, v: "One-time", d: "Deed drafting, title due-diligence and registration.", s: "National notarial chamber", u: gmaps(`notary chamber ${country}`) },
    { n: "Annual property tax", c: "Varies by municipality", v: "Annual", d: "Recurring ownership tax — request the current bill during due diligence.", s: "Municipal tax office", u: gmaps(`property tax office ${country}`) },
    { n: "Rental licence / registration", c: "Varies by city", v: "Often annual", d: "Short-term rentals in particular frequently require a municipal permit — verify locally before underwriting Airbnb income.", s: "City hall", u: gmaps(`short term rental licence ${country}`) },
  ];
};

/* ---------------- live listing portals per country ---------------- */
const PORTALS = {
  "United States": [["Zillow", "https://www.zillow.com"], ["Realtor.com", "https://www.realtor.com"]],
  Canada: [["Realtor.ca", "https://www.realtor.ca"], ["Centris (Québec)", "https://www.centris.ca"]],
  Mexico: [["Inmuebles24", "https://www.inmuebles24.com"], ["Vivanuncios", "https://www.vivanuncios.com.mx"]],
  "Dominican Republic": [["SuperCasas", "https://www.supercasas.com"], ["Corotos Inmuebles", "https://www.corotos.com.do"]],
  Panama: [["Encuentra24", "https://www.encuentra24.com"]],
  "Costa Rica": [["Encuentra24", "https://www.encuentra24.com/costa-rica-es"]],
  Colombia: [["Fincaraíz", "https://www.fincaraiz.com.co"], ["Metrocuadrado", "https://www.metrocuadrado.com"]],
  Brazil: [["ZAP Imóveis", "https://www.zapimoveis.com.br"], ["VivaReal", "https://www.vivareal.com.br"]],
  Chile: [["Portalinmobiliario", "https://www.portalinmobiliario.com"]],
  Uruguay: [["InfoCasas", "https://www.infocasas.com.uy"]],
  Argentina: [["Zonaprop", "https://www.zonaprop.com.ar"]],
  Peru: [["Urbania", "https://urbania.pe"]],
  France: [["SeLoger", "https://www.seloger.com"], ["Bien'ici", "https://www.bienici.com"]],
  Spain: [["Idealista", "https://www.idealista.com"], ["Fotocasa", "https://www.fotocasa.es"]],
  Portugal: [["Idealista PT", "https://www.idealista.pt"], ["Imovirtual", "https://www.imovirtual.com"]],
  Italy: [["Immobiliare.it", "https://www.immobiliare.it"], ["Idealista IT", "https://www.idealista.it"]],
  Germany: [["ImmobilienScout24", "https://www.immobilienscout24.de"], ["Immowelt", "https://www.immowelt.de"]],
  "United Kingdom": [["Rightmove", "https://www.rightmove.co.uk"], ["Zoopla", "https://www.zoopla.co.uk"]],
  Ireland: [["Daft.ie", "https://www.daft.ie"]],
  Netherlands: [["Funda", "https://www.funda.nl"]],
  Belgium: [["Immoweb", "https://www.immoweb.be"]],
  Switzerland: [["Homegate", "https://www.homegate.ch"]],
  Greece: [["Spitogatos", "https://www.spitogatos.gr"]],
  Cyprus: [["Bazaraki", "https://www.bazaraki.com"]],
  Malta: [["PropertyMarket.com.mt", "https://www.propertymarket.com.mt"]],
  Poland: [["Otodom", "https://www.otodom.pl"]],
  Czechia: [["Sreality", "https://www.sreality.cz"]],
  Hungary: [["ingatlan.com", "https://ingatlan.com"]],
  Croatia: [["Njuškalo", "https://www.njuskalo.hr/nekretnine"]],
  Georgia: [["MyHome.ge", "https://www.myhome.ge"]],
  Turkey: [["Sahibinden", "https://www.sahibinden.com"], ["Hepsiemlak", "https://www.hepsiemlak.com"]],
  "United Arab Emirates": [["Bayut", "https://www.bayut.com"], ["Property Finder", "https://www.propertyfinder.ae"]],
  Qatar: [["Property Finder QA", "https://www.propertyfinder.qa"]],
  Morocco: [["Mubawab", "https://www.mubawab.ma"]],
  Mauritius: [["Lexpress Property", "https://www.lexpressproperty.com"]],
  "South Africa": [["Property24", "https://www.property24.com"], ["Private Property", "https://www.privateproperty.co.za"]],
  Japan: [["SUUMO", "https://suumo.jp"], ["Real Estate Japan", "https://realestate.co.jp"]],
  "South Korea": [["Zigbang", "https://www.zigbang.com"]],
  Singapore: [["PropertyGuru", "https://www.propertyguru.com.sg"]],
  Malaysia: [["PropertyGuru MY", "https://www.propertyguru.com.my"], ["iProperty", "https://www.iproperty.com.my"]],
  Thailand: [["DDproperty", "https://www.ddproperty.com"], ["FazWaz", "https://www.fazwaz.com"]],
  Philippines: [["Lamudi", "https://www.lamudi.com.ph"]],
  Indonesia: [["Rumah123", "https://www.rumah123.com"]],
  Vietnam: [["Batdongsan", "https://batdongsan.com.vn"]],
  Australia: [["realestate.com.au", "https://www.realestate.com.au"], ["Domain", "https://www.domain.com.au"]],
  "New Zealand": [["Trade Me Property", "https://www.trademe.co.nz/a/property"]],
};

/* ---------------- FX converter (indicative, editable) ---------------- */
const FX_BASE = {
  USD: 1, EUR: 0.92, GBP: 0.79, CAD: 1.37, AUD: 1.52, NZD: 1.66, CHF: 0.88,
  JPY: 152, KRW: 1360, SGD: 1.34, MYR: 4.5, THB: 34.5, PHP: 57, IDR: 15900,
  VND: 25300, CNY: 7.2, HKD: 7.8, INR: 84, AED: 3.67, QAR: 3.64, SAR: 3.75,
  MXN: 18.5, DOP: 61, BRL: 5.4, COP: 4100, CLP: 950, PEN: 3.75, ARS: 1050,
  UYU: 40, CRC: 515, ZAR: 18.2, MAD: 9.9, MUR: 46, TRY: 36,
  PLN: 3.95, CZK: 23.2, HUF: 356, GEL: 2.7, NOK: 10.6, SEK: 10.4, DKK: 6.9,
};

/* ================================================================
   MODULAR PROPERTY-INTELLIGENCE PROVIDER LAYER
   Every external integration is a swappable adapter: keys are set
   at runtime (⚙, memory-only), responses cached in-memory with TTL,
   attribution preserved, official APIs only — never scraping.
   Fallbacks keep the app useful with zero keys configured.
   ================================================================ */
const CACHE = new Map();
const cGet = (k) => { const e = CACHE.get(k); if (e && e.exp > Date.now()) return e.v; CACHE.delete(k); return null; };
const cSet = (k, v, ttl = 5 * 60 * 1000) => { if (CACHE.size > 300) CACHE.clear(); CACHE.set(k, { v, exp: Date.now() + ttl }); };

/* --- Google Maps Platform adapter (JS SDK · Geocoding · Places · Places Photos · Static Maps · Street View) --- */
let _mapsPromise = null;
const loadMapsSdk = (key) => {
  if (window.google && window.google.maps && window.google.maps.places) return Promise.resolve(window.google.maps);
  if (_mapsPromise) return _mapsPromise;
  _mapsPromise = new Promise((res, rej) => {
    const sc = document.createElement("script");
    sc.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(key)}&libraries=places&v=weekly`;
    sc.async = true;
    sc.onerror = () => { _mapsPromise = null; rej(new Error("Maps SDK unreachable (check key, billing, or CSP)")); };
    sc.onload = () => res(window.google.maps);
    document.head.appendChild(sc);
  });
  return _mapsPromise;
};
const staticMapUrl = (key, q, { zoom = 17, type = "satellite", w = 640, h = 300 } = {}) =>
  `https://maps.googleapis.com/maps/api/staticmap?center=${encodeURIComponent(q)}&zoom=${zoom}&size=${w}x${h}&scale=2&maptype=${type}&key=${encodeURIComponent(key)}`;
const streetViewUrl = (key, q, { w = 640, h = 300 } = {}) =>
  `https://maps.googleapis.com/maps/api/streetview?location=${encodeURIComponent(q)}&size=${w}x${h}&key=${encodeURIComponent(key)}`;

/* --- Listings / MLS & Developer adapters: implement fetch() against your licensed
       feeds (RESO Web API, ATTOM, RentCast, CoreLogic; builder portals for renderings
       & construction progress) and flip live:true — the UI reads these slots. --- */
const ListingsProvider = { name: "Illustrative generator", live: false, note: "Connect RESO / ATTOM / RentCast for licensed photos, pricing & history." };
const DeveloperProvider = { name: "Not connected", live: false, note: "Connect builder/developer APIs for renderings, specs & construction updates." };

/* --- suggested licensed brokerages by market (contact via official sites) --- */
const BROKERS = {
  "United Arab Emirates": [["Betterhomes", "https://www.bhomes.com"], ["Allsopp & Allsopp", "https://www.allsoppandallsopp.com"], ["haus & haus", "https://www.hausandhaus.com"]],
  "Dominican Republic": [["RE/MAX RD", "https://www.remax.com.do"], ["Century 21 RD", "https://www.century21.com.do"]],
  "United States": [["Compass", "https://www.compass.com"], ["Coldwell Banker", "https://www.coldwellbanker.com"]],
  Canada: [["Royal LePage", "https://www.royallepage.ca"], ["RE/MAX Canada", "https://www.remax.ca"]],
  France: [["Barnes", "https://www.barnes-international.com"], ["Orpi", "https://www.orpi.com"]],
  Spain: [["Engel & Völkers", "https://www.engelvoelkers.com"], ["Lucas Fox", "https://www.lucasfox.com"]],
  Portugal: [["ERA Portugal", "https://www.era.pt"], ["Fine & Country PT", "https://www.fineandcountry.pt"]],
  "United Kingdom": [["Savills", "https://www.savills.co.uk"], ["Knight Frank", "https://www.knightfrank.co.uk"]],
  Mexico: [["Engel & Völkers MX", "https://www.engelvoelkers.com/mx"], ["Century 21 México", "https://century21mexico.com"]],
  Thailand: [["CBRE Thailand", "https://www.cbre.co.th"], ["FazWaz", "https://www.fazwaz.com"]],
  Japan: [["Housing Japan", "https://housingjapan.com"], ["Japan Property Central", "https://japanpropertycentral.com"]],
  Australia: [["Ray White", "https://www.raywhite.com"], ["McGrath", "https://www.mcgrath.com.au"]],
  Singapore: [["PropNex", "https://www.propnex.com"], ["ERA Singapore", "https://www.era.com.sg"]],
  Italy: [["Lionard", "https://www.lionard.com"], ["Engel & Völkers IT", "https://www.engelvoelkers.com/it"]],
  Germany: [["Engel & Völkers DE", "https://www.engelvoelkers.com/de"], ["Von Poll", "https://www.von-poll.com"]],
  default: [["Engel & Völkers", "https://www.engelvoelkers.com"], ["RE/MAX Global", "https://www.remax.com"]],
};

/* --- dropdown ladders for filters, scaled to local price levels --- */
const nice = (x) => { const pw = Math.pow(10, Math.floor(Math.log10(Math.max(1, x)))); const r = x / pw; const st = r < 1.5 ? 1 : r < 3.5 ? 2.5 : r < 7.5 ? 5 : 10; return st * pw; };
const priceLadder = (pm2) => { const ref = nice(pm2 * 60); return [0.5, 1, 1.5, 2, 3, 4, 6, 8, 12, 16, 24].map((m2) => nice(ref * m2)); };

/* --- AI analysis engine: investment score · ROI · yield · risk --- */
function intelligence(a, p, mode = "mortgage") {
  const comp = [];
  const add = (k, raw, score, note) => comp.push({ k, raw, score: Math.max(0, Math.min(100, Math.round(score))), note });
  const cf = mode === "mortgage" ? a.cashFlowMortgage : a.cashFlowCash;
  add("Cash flow", fmt(cf, a.cur), 50 + (cf / (a.effRent || 1)) * 120, cf >= 0 ? (mode === "mortgage" ? "Positive carry under leverage" : "Positive unlevered income") : "Rent doesn't cover costs");
  add("Cap rate", pct(a.capRate), a.capRate * 11, a.capRate >= 6 ? "Strong income yield" : a.capRate >= 4 ? "Fair yield" : "Thin yield vs risk");
  const coc = mode === "mortgage" ? a.cocMortgage : (a.totalProjectCost > 0 ? (a.cashFlowCash * 12 / a.totalProjectCost) * 100 : 0);
  add("Cash-on-cash", pct(coc), 45 + coc * 5, "Annual return on cash invested");
  if (mode === "mortgage") add("DSCR", isFinite(a.dscr) ? a.dscr.toFixed(2) : "—", (a.dscr - 0.8) * 120, a.dscr >= 1.2 ? "Comfortable debt cover" : "Below typical lender floor");
  const vsMkt = a.priceM2 > 0 && p.cityPriceM2 > 0 ? a.priceM2 / clamp(p.cityPriceM2, LIM.money) : 1;
  add("Price vs market", pct((vsMkt - 1) * 100), 100 - (vsMkt - 0.85) * 180, vsMkt <= 1 ? "At or below city average" : "Premium to city average");
  add("Market trend", pct(clamp(p.cityGrowth, { min: -30, max: 60 })), 50 + clamp(p.cityGrowth, { min: -30, max: 60 }) * 6, "Recent price momentum");
  add("Vacancy risk", pct(clamp(p.cityVacancy, LIM.pct)), 95 - clamp(p.cityVacancy, LIM.pct) * 6, "Local vacancy conditions");
  const score = Math.round(comp.reduce((sm, c) => sm + c.score, 0) / comp.length);
  const grade = score >= 80 ? "A" : score >= 68 ? "B+" : score >= 56 ? "B" : score >= 44 ? "C" : "D";
  const risks = [];
  if (mode === "mortgage" && a.dscr < 1.2) risks.push("DSCR under 1.20 — lender-approval and refinancing risk.");
  if (cf < 0) risks.push("Negative monthly cash flow at the assumed rent.");
  if (vsMkt > 1.1) risks.push("Paying more than 10% above the city average per m².");
  if (clamp(p.vacancyPct, LIM.pct) < 5) risks.push("Vacancy under 5% is optimistic for most markets.");
  if ((MARKETS[p.country].own || "").match(/ban|restrict|leasehold|permit/i)) risks.push("Foreign-ownership constraints here — confirm the structure with local counsel.");
  if (mode === "mortgage" && clamp(p.rate, LIM.rate) >= 9) risks.push("High-rate environment — stress-test exit and refinance paths.");
  return { score, grade, comp, risks };
}


/* ---------------- helpers ---------------- */
const fmt = (n, cur = "USD", d = 0) =>
  isFinite(n) ? new Intl.NumberFormat("en-US", { style: "currency", currency: cur, maximumFractionDigits: d }).format(n) : "—";
const pct = (n, d = 1) => (isFinite(n) ? `${n.toFixed(d)}%` : "—");
/* ---------------- self-contained luxury artwork (no external images — always renders) ---------------- */
const PALETTES = {
  desert: ["#F5CE84", "#E1936F", "#8E5B9E"], coast: ["#7FB8E8", "#5E8FD8", "#2E5AA8"],
  emerald: ["#8FD8B8", "#4FA98C", "#1E6B58"], dusk: ["#F2B8C6", "#B98BD8", "#5E5AB8"],
  alpine: ["#C8DCF0", "#8FB2D8", "#4E6E9E"], metro: ["#C9D6E8", "#8E9EC8", "#4E5E8E"],
};
const COUNTRY_PAL = {
  "United Arab Emirates": "desert", Qatar: "desert", Morocco: "desert", Turkey: "dusk", Georgia: "alpine",
  "Dominican Republic": "coast", Mexico: "coast", Panama: "coast", "Costa Rica": "emerald", Thailand: "coast",
  Indonesia: "emerald", Philippines: "coast", Mauritius: "coast", Greece: "coast", Croatia: "coast",
  Portugal: "coast", Spain: "dusk", Italy: "dusk", France: "dusk", Switzerland: "alpine", Austria: "alpine",
  Japan: "dusk", "New Zealand": "emerald", Australia: "coast", Canada: "alpine", "South Africa": "emerald",
};
const skylineURI = (color) => {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='240' viewBox='0 0 1200 240'><g fill='${color}' fill-opacity='0.10'><path d='M0 240V150h34v90zM50 240V110h26v-18h12v18h26v130zM128 240V170h40v70zM182 240V96h18l6-30 6 30h18v144zM246 240V140h30v-16h14v116zM306 240V60h10l4-44 4 44h10v20h14v160zM366 240V150h44v90zM426 240V120h22v-24h12v24h22v120zM498 240V170h36v70zM548 240V90h16v-20h10v20h16v150zM606 240V160h48v80zM672 240V60h8l5-52 5 52h8v40h16v140zM732 240V140h34v100zM782 240V110h20v-16h12v16h20v130zM852 240V180h40v60zM908 240V100h26v140zM950 240V150h20v-18h10v18h20v90zM1016 240V130h30v110zM1062 240V80h12l4-32 4 32h12v160zM1110 240V160h40v80z'/></g></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
};
const wallpaper = (country) => {
  const [c1, c2, c3] = PALETTES[COUNTRY_PAL[country]] || PALETTES[Object.keys(PALETTES)[hashStr(country) % 6]] || PALETTES.metro;
  return {
    backgroundColor: "#FFFFFF",
    backgroundImage: `${skylineURI("#0A2540")}, radial-gradient(90% 60% at 80% -10%, ${c3}33, transparent 60%), linear-gradient(180deg, ${c1}D9 0%, ${c2}66 16%, rgba(255,255,255,0.96) 40%, #FFFFFF 62%)`,
    backgroundRepeat: "repeat-x, no-repeat, no-repeat",
    backgroundPosition: "bottom center, top, top",
    backgroundSize: "auto 220px, cover, cover",
    backgroundAttachment: "fixed, fixed, fixed",
  };
};
const TYPE_GLYPH = { house: "⌂", condo: "▤", plex: "▦", villa: "✦", commercial: "◫", land: "❖" };
const listingImg = (city, type, i) => {
  const [c1, c2] = PALETTES[Object.keys(PALETTES)[(hashStr(city + type) + i) % 6]];
  const g = TYPE_GLYPH[type] || "⌂";
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='640' height='420'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='${c1}'/><stop offset='1' stop-color='${c2}'/></linearGradient></defs><rect width='640' height='420' fill='url(%23g)'/><g fill='rgba(255,255,255,0.85)'><rect x='0' y='330' width='640' height='90' fill='rgba(255,255,255,0.25)'/><text x='320' y='240' font-size='120' text-anchor='middle' font-family='Georgia'>${g}</text></g></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
};
const STREETS = {
  "United Arab Emirates": ["Sheikh Zayed Road", "Palm Jumeirah Crescent", "Marina Walk", "Jumeirah Beach Road", "Al Wasl Road", "Downtown Boulevard", "Bluewaters Drive", "City Walk Avenue"],
  France: ["Avenue Montaigne", "Rue de Rivoli", "Quai de la Seine", "Boulevard Haussmann", "Rue du Faubourg", "Avenue Foch", "Rue Cler", "Place des Vosges"],
  "Dominican Republic": ["Avenida Anacaona", "Calle El Conde", "Boulevard Turístico del Este", "Avenida Barceló", "Calle Duarte", "Avenida España", "Carretera Verón", "Calle Las Ballenas"],
  "United States": ["Ocean Drive", "Park Avenue", "Sunset Boulevard", "Brickell Bay Drive", "Lake Shore Drive", "Peachtree Street", "Congress Avenue", "Collins Avenue"],
  default: ["Grand Avenue", "Harbor Lane", "Royal Crescent", "Park Boulevard", "Sunset Way", "Palm Court", "Riverside Terrace", "Garden Promenade"],
};

/* ---------------- sample listings generator (clearly labeled demo) ---------------- */
const TYPE_KEYS = ["house", "condo", "plex", "villa", "commercial", "land"];
function genListings(city, country) {
  const m = MARKETS[country]; if (!m) return [];
  const h = hashStr(city + country);
  const streets = STREETS[country] || STREETS.default;
  const rnd = (i, a, b) => a + ((h * (i + 7)) % 1000) / 1000 * (b - a);
  return Array.from({ length: 8 }, (_, i) => {
    const type = TYPE_KEYS[(h + i) % 6];
    const area = Math.round(type === "land" ? rnd(i, 400, 2500) : type === "commercial" ? rnd(i, 150, 800) : type === "villa" ? rnd(i, 220, 520) : type === "plex" ? rnd(i, 260, 620) : type === "condo" ? rnd(i, 55, 160) : rnd(i, 110, 320));
    const mult = { house: 1, condo: 0.92, plex: 1.05, villa: 1.45, commercial: 1.15, land: 0.3 }[type];
    const price = Math.round((m.pm2 * area * mult * rnd(i, 0.85, 1.25)) / 1000) * 1000;
    const beds = type === "land" ? 0 : type === "commercial" ? 0 : type === "plex" ? Math.round(rnd(i, 4, 10)) : Math.round(rnd(i, 1, 5));
    const year = type === "land" ? YEAR : Math.round(rnd(i, 1975, YEAR));
    const status = rnd(i, 0, 1) > 0.75 ? "to-build" : "built";
    return {
      id: `${h}-${i}`, type, area, price, beds,
      addr: `${101 + ((h + i * 37) % 899)} ${streets[(h + i) % streets.length]}`,
      baths: type === "land" || type === "commercial" ? 0 : Math.max(1, Math.round(beds * 0.7)),
      parking: Math.round(rnd(i, 0, 3)), year, status,
      rent: Math.round((price * rnd(i, 0.05, 0.08)) / 12 / 10) * 10,
      img: listingImg(city, type, i),
      name: `${type === "villa" ? "Villa" : type === "condo" ? "Residence" : type === "plex" ? "Plex" : type === "commercial" ? "Commercial unit" : type === "land" ? "Lot" : "House"} ${["Aurora", "Mirador", "Solstice", "Riviera", "Vista", "Lumen", "Amber", "Horizon"][i]}`,
    };
  });
}

/* ---------------- financial engine ---------------- */
function analyze(p) {
  const m = MARKETS[p.country]; const cur = m.cur;
  const land = clamp(p.landPrice, LIM.money);
  const building = clamp(p.buildingPrice, LIM.money) + (p.status === "to-build" ? clamp(p.constructionCost, LIM.money) : 0);
  const basePrice = land + building;
  const reno = clamp(p.renovation, LIM.money);
  const transferTax = (basePrice * clamp(p.transferTaxPct, LIM.pct)) / 100;
  const notary = (basePrice * clamp(p.notaryPct, LIM.pct)) / 100;
  const closing = transferTax + notary + clamp(p.inspection, LIM.money) + clamp(p.legal, LIM.money) + clamp(p.licenses, LIM.money);
  const down = (basePrice * clamp(p.downPct, LIM.pct)) / 100;
  const cashNeeded = down + closing + reno;
  const totalProjectCost = basePrice + closing + reno;
  const loan = Math.max(0, basePrice - down);
  const rate = clamp(p.rate, LIM.rate);
  const amortYears = clamp(p.amortYears, LIM.years);
  const termYears = clamp(p.termYears, LIM.years);
  const r = rate / 100 / 12, n = amortYears * 12;
  const pmt = loan > 0 && r > 0 ? (loan * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1) : loan > 0 ? loan / n : 0;
  let bal = loan, totalInterest = 0, balanceAtTerm = loan;
  const appreciation = clamp(p.appreciationPct, { min: -20, max: 30 });
  const schedule = [{ year: 0, balance: Math.round(loan), value: Math.round(basePrice + reno), equity: Math.round(down + reno) }];
  for (let mo = 1; mo <= n; mo++) {
    const i = bal * r, pr = Math.min(pmt - i, bal);
    bal = Math.max(0, bal - pr); totalInterest += i;
    if (mo === termYears * 12) balanceAtTerm = bal;
    if (mo % 12 === 0) {
      const yr = mo / 12;
      const value = (basePrice + reno) * Math.pow(1 + appreciation / 100, yr);
      schedule.push({ year: yr, balance: Math.round(bal), value: Math.round(value), equity: Math.round(value - bal) });
    }
  }
  if (termYears * 12 > n) balanceAtTerm = 0;
  const grossRent = clamp(p.potentialRent, LIM.money) + clamp(p.otherIncome, LIM.money);
  const vac = clamp(p.vacancyPct, LIM.pct) / 100;
  const effRent = grossRent * (1 - vac);
  const opexMo = clamp(p.propertyTaxYr, LIM.money) / 12 + clamp(p.insuranceYr, LIM.money) / 12 +
    clamp(p.condoFeesMo, LIM.money) + clamp(p.utilitiesMo, LIM.money) +
    (grossRent * clamp(p.maintenancePct, LIM.pct)) / 100 + (grossRent * clamp(p.mgmtPct, LIM.pct)) / 100;
  const noiYr = (effRent - opexMo) * 12;
  const cashFlowMortgage = effRent - opexMo - pmt;
  const cashFlowCash = effRent - opexMo;
  const capRate = totalProjectCost > 0 ? (noiYr / totalProjectCost) * 100 : 0;
  const cocMortgage = cashNeeded > 0 ? ((cashFlowMortgage * 12) / cashNeeded) * 100 : 0;
  const grm = grossRent > 0 ? totalProjectCost / (grossRent * 12) : Infinity;
  const breakEvenRent = (opexMo + pmt) / (1 - vac || 1);
  const dscr = pmt > 0 ? noiYr / (pmt * 12) : Infinity;
  const rs = (rate + 2) / 100 / 12;
  const pmtStress = loan > 0 ? (loan * rs * Math.pow(1 + rs, n)) / (Math.pow(1 + rs, n) - 1) : 0;
  const tYr = Math.min(termYears, amortYears);
  const valueAtTerm = (basePrice + reno) * Math.pow(1 + appreciation / 100, tYr);
  const equityAtTerm = valueAtTerm - balanceAtTerm;
  const principalPaidAtTerm = loan - balanceAtTerm;
  const priceM2 = clamp(p.buildingArea, LIM.dim) > 0 ? basePrice / clamp(p.buildingArea, LIM.dim) : 0;
  return {
    cur, sym: m.sym, land, building, basePrice, reno, transferTax, notary, closing, down, cashNeeded,
    totalProjectCost, loan, pmt, schedule, totalInterest, balanceAtTerm, grossRent, effRent, opexMo,
    noiYr, cashFlowMortgage, cashFlowCash, capRate, cocMortgage, grm, breakEvenRent, dscr, pmtStress,
    valueAtTerm, equityAtTerm, principalPaidAtTerm, termYr: tYr, priceM2, own: m.own,
  };
}

const blankProject = (country = "United Arab Emirates", city = "") => {
  const m = MARKETS[country];
  return {
    id: Date.now() + Math.random(), name: "", country, city: city || m.cities[0] || "", neighborhood: "", address: "",
    status: "built", type: "house",
    landPrice: Math.round(m.pm2 * 40), buildingPrice: Math.round(m.pm2 * 160), renovation: 0, constructionCost: 0,
    landArea: 500, buildingArea: 200, areaUnit: "m²",
    rooms: 3, bathrooms: 2, parking: 2, wallHeight: 2.7, yearBuilt: YEAR - 5,
    potentialRent: Math.round((m.pm2 * 200 * 0.06) / 12), otherIncome: 0, description: "",
    images: ["", "", "", ""],
    brokerName: "", brokerPhone: "", brokerEmail: "", brokerUrl: "",
    downPct: m.minDown, bank: m.banks[0].n, rate: m.banks[0].r,
    amortYears: 25, termYears: 5,
    transferTaxPct: m.tt, notaryPct: m.notaryPct, inspection: 500, legal: 1200, licenses: 0,
    vacancyPct: 5, propertyTaxYr: Math.round(m.pm2 * 200 * 0.006), insuranceYr: 1100, condoFeesMo: 0,
    maintenancePct: 5, mgmtPct: 0, utilitiesMo: 0, appreciationPct: 3,
    cityPriceM2: m.pm2, cityRentM2: Math.round((m.pm2 * 0.06) / 12), cityVacancy: 5, cityGrowth: 4,
    demoPop: 250000, demoMedianAge: 36, demoMedianIncome: Math.round(m.pm2 * 12), demoRenters: 42, demoGrowth: 1.2,
  };
};

/* ---------------- UI atoms ---------------- */
const inputStyle = {
  width: "100%", padding: "10px 12px", borderRadius: 9, border: `1px solid ${C.border}`,
  background: "#fff", color: C.ink, fontSize: 13.5, outline: "none", fontFamily: "inherit", boxSizing: "border-box",
};
const Label = ({ children }) => (
  <div style={{ fontSize: 11, letterSpacing: "0.09em", textTransform: "uppercase", color: "#2E4360", marginBottom: 5, fontWeight: 700 }}>{children}</div>
);
const Field = ({ label, children, hint }) => (
  <div style={{ marginBottom: 13 }}>
    <Label>{label}</Label>{children}
    {hint && <div style={{ fontSize: 11, color: C.faint, marginTop: 4, lineHeight: 1.5 }}>{hint}</div>}
  </div>
);
const Num = ({ value, onChange, prefix, suffix, step = 1, limit = LIM.money }) => (
  <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
    {prefix && <span style={{ position: "absolute", left: 11, fontSize: 12.5, color: C.faint }}>{prefix}</span>}
    <input type="number" value={value} step={step} min={limit.min} max={limit.max}
      onChange={(e) => onChange(e.target.value === "" ? "" : clamp(e.target.value, limit))}
      style={{ ...inputStyle, paddingLeft: prefix ? 42 : 12, paddingRight: suffix ? 58 : 12 }} />
    {suffix && <span style={{ position: "absolute", right: 11, fontSize: 12, color: C.faint }}>{suffix}</span>}
  </div>
);
const Txt = ({ value, onChange, placeholder, len = LIM.text }) => (
  <input style={inputStyle} value={value} placeholder={placeholder} maxLength={len}
    onChange={(e) => onChange(sanitize(e.target.value, len))} />
);
const Sel = ({ value, onChange, options }) => (
  <select value={value} onChange={(e) => onChange(e.target.value)} style={{ ...inputStyle, cursor: "pointer" }}>
    {options.map((o) => <option key={o.value ?? o} value={o.value ?? o}>{o.label ?? o}</option>)}
  </select>
);
const Card = ({ title, subtitle, right, children, style, accent }) => (
  <div style={{
    background: C.card, border: `1px solid ${accent ? C.sapphire + "44" : C.border}`,
    borderRadius: 18, padding: 24, boxShadow: "0 1px 2px rgba(10,37,64,0.04), 0 10px 30px rgba(10,37,64,0.05)",
    backdropFilter: "blur(6px)", ...style,
  }}>
    {(title || right) && (
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8, marginBottom: 14 }}>
        <div>
          {title && <div style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 23, fontWeight: 700, color: C.navy, letterSpacing: "0.01em" }}>{title}</div>}
          {subtitle && <div style={{ fontSize: 12.5, color: "#44586F", marginTop: 5, lineHeight: 1.55, maxWidth: 640 }}>{subtitle}</div>}
        </div>
        {right}
      </div>
    )}
    {children}
  </div>
);
const KPI = ({ label, value, sub, tone, big }) => (
  <div style={{
    background: "#fff", borderRadius: 14, padding: big ? "18px 20px" : "14px 16px",
    border: `1px solid ${C.border}`, boxShadow: "0 1px 2px rgba(10,37,64,0.04)",
    borderTop: `2px solid ${tone === "good" ? C.teal : tone === "bad" ? C.red : C.borderD}`,
  }}>
    <div style={{ fontSize: 11, letterSpacing: "0.09em", textTransform: "uppercase", color: "#2E4360", fontWeight: 700 }}>{label}</div>
    <div style={{
      fontSize: big ? 27 : 21, fontWeight: 700, marginTop: 6, lineHeight: 1.12, wordBreak: "break-word",
      fontFamily: "'Cormorant Garamond', Georgia, serif",
      color: tone === "good" ? C.green : tone === "bad" ? C.red : C.navy, fontVariantNumeric: "tabular-nums",
    }}>{value}</div>
    {sub && <div style={{ fontSize: 11, color: C.faint, marginTop: 5, lineHeight: 1.5 }}>{sub}</div>}
  </div>
);
const Stat = ({ l, v }) => (
  <div style={{ display: "flex", justifyContent: "space-between", gap: 12, fontSize: 13, padding: "8px 0", borderBottom: `1px solid ${C.border}` }}>
    <span style={{ color: "#44586F" }}>{l}</span>
    <span style={{ color: C.ink, fontWeight: 600, fontVariantNumeric: "tabular-nums", textAlign: "right" }}>{v}</span>
  </div>
);
const Btn = ({ onClick, children, ghost, disabled, style }) => (
  <button onClick={onClick} disabled={disabled} style={{
    padding: "11px 20px", borderRadius: 10, cursor: disabled ? "not-allowed" : "pointer",
    fontSize: 13, fontWeight: 600, fontFamily: "inherit", letterSpacing: "0.02em",
    border: ghost ? `1px solid ${C.borderD}` : "none",
    background: disabled ? C.faint : ghost ? "#fff" : C.navy,
    color: ghost ? C.navy : "#fff", boxShadow: ghost ? "none" : "0 1px 3px rgba(10,37,64,0.22)", ...style,
  }}>{children}</button>
);

/* ---------------- logo ---------------- */
const Logo = ({ size = 40 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-label="ML Investments logo">
    <rect x="1.5" y="1.5" width="45" height="45" rx="12" stroke={C.navy} strokeWidth="1.6" fill="#fff" />
    {/* roofline M whose final stroke settles into an L baseline */}
    <path d="M11 33 V17 L20 27 L29 17 V31 H37" stroke={C.sapphire} strokeWidth="3.1" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <circle cx="37" cy="17" r="2.1" fill={C.navy} />
  </svg>
);

/* ---------------- nearby service categories ---------------- */
const NEARBY = [
  ["🛒", "Grocery & stores", "grocery stores"], ["🍽️", "Restaurants", "restaurants"],
  ["☕", "Cafés", "coffee shops"], ["🎭", "Entertainment", "entertainment"],
  ["🏫", "Schools", "schools"], ["🏥", "Hospitals", "hospitals"],
  ["🏋️", "Gyms", "gyms"], ["🌳", "Parks", "parks"],
  ["🚉", "Transit", "public transit stations"], ["🏦", "Banks", "banks"],
  ["💊", "Pharmacies", "pharmacies"], ["🏖️", "Beaches", "beaches"],
];


/* ---------------- Google Maps Platform panels (official APIs, attributed) ---------------- */
function LocationMaps({ loc, mapsKey, lang, t }) {
  if (mapsKey) {
    return (
      <div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          <img src={staticMapUrl(mapsKey, loc, { type: "satellite" })} alt="Satellite view — Imagery © Google" style={{ width: "100%", height: 150, objectFit: "cover", borderRadius: 12, border: `1px solid ${C.border}` }} />
          <img src={streetViewUrl(mapsKey, loc)} alt="Street View — © Google" style={{ width: "100%", height: 150, objectFit: "cover", borderRadius: 12, border: `1px solid ${C.border}` }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, fontSize: 12 }}>
          <span style={{ color: "#44586F" }}>🛰 Satellite & Street View — Imagery <a href="https://cloud.google.com/maps-platform/terms" target="_blank" rel="noopener noreferrer">© Google</a></span>
          <a href={gmaps(loc)} target="_blank" rel="noopener noreferrer">{t.fullMap} →</a>
        </div>
      </div>
    );
  }
  return (
    <div>
      <LocationMaps loc={loc || p.country} mapsKey={mapsKey} lang={lang} t={t} />
    </div>
  );
}

function NearbyPanel({ query, loc, mapsKey, lang, t }) {
  const ref = useRef(null);
  const [places, setPlaces] = useState(null);
  const [err, setErr] = useState("");
  useEffect(() => {
    let dead = false;
    setPlaces(null); setErr("");
    if (!mapsKey || !query || !ref.current) return;
    const ck = `nearby:${query}:${loc}`;
    loadMapsSdk(mapsKey)
      .then((g) => new Promise((res, rej) =>
        new g.Geocoder().geocode({ address: loc }, (r, st) => (st === "OK" && r && r[0]) ? res({ g, c: r[0].geometry.location }) : rej(new Error("Geocoding failed for this address")))))
      .then(({ g, c }) => {
        if (dead || !ref.current) return;
        const map = new g.Map(ref.current, { center: c, zoom: 15, mapTypeControl: false, streetViewControl: false, fullscreenControl: false });
        new g.Marker({ map, position: c });
        const hit = cGet(ck);
        const paint = (top) => { top.forEach((pl) => new g.Marker({ map, position: pl.pos })); setPlaces(top); };
        if (hit) { paint(hit); return; }
        new g.places.PlacesService(map).nearbySearch({ location: c, radius: 1200, keyword: query }, (res2, st) => {
          if (dead) return;
          if (st !== g.places.PlacesServiceStatus.OK || !res2) { setErr("No Places results here"); return; }
          const top = res2.slice(0, 6).map((pl) => ({
            id: pl.place_id, name: pl.name, rating: pl.rating, addr: pl.vicinity, pos: pl.geometry.location,
            photo: (pl.photos && pl.photos[0]) ? pl.photos[0].getUrl({ maxWidth: 240, maxHeight: 160 }) : null,
            attr: (pl.photos && pl.photos[0] && pl.photos[0].html_attributions && pl.photos[0].html_attributions[0]) || "",
          }));
          cSet(ck, top); paint(top);
        });
      })
      .catch((e) => !dead && setErr(String((e && e.message) || e)));
    return () => { dead = true; };
  }, [query, loc, mapsKey]);

  if (!query) return <div style={{ fontSize: 12.5, color: C.faint, padding: "26px 0", textAlign: "center", border: `1px dashed ${C.border}`, borderRadius: 12 }}>☝️ Select a category to see nearby places.</div>;
  if (!mapsKey) return (
    <div>
      <div style={{ borderRadius: 12, overflow: "hidden", border: `1px solid ${C.border}` }}>
        <iframe title="nearby-map" src={gmapsEmbed(`${query} near ${loc}`, lang)} width="100%" height="260"
          style={{ border: 0, display: "block" }} loading="lazy"
          sandbox="allow-scripts allow-same-origin allow-popups allow-forms" referrerPolicy="no-referrer-when-downgrade" />
      </div>
      <div style={{ fontSize: 11.5, color: C.faint, marginTop: 8 }}>Preview via Google's own embed. Add a Google Maps Platform key (⚙) to enable the Places API: photos, ratings and details, fully attributed.</div>
    </div>
  );
  return (
    <div>
      <div ref={ref} style={{ height: 240, borderRadius: 12, border: `1px solid ${C.border}`, overflow: "hidden", background: C.surface }} />
      {err && <div style={{ fontSize: 12, color: C.red, marginTop: 8 }}>{err}</div>}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 10, marginTop: 10 }}>
        {(places || []).map((pl) => (
          <a key={pl.id} href={`https://www.google.com/maps/place/?q=place_id:${pl.id}`} target="_blank" rel="noopener noreferrer"
            style={{ textDecoration: "none", border: `1px solid ${C.border}`, borderRadius: 12, overflow: "hidden", background: "#fff" }}>
            {pl.photo ? <img src={pl.photo} alt={pl.name} style={{ width: "100%", height: 84, objectFit: "cover", display: "block" }} /> : <div style={{ height: 84, background: C.surface }} />}
            <div style={{ padding: "8px 10px" }}>
              <div style={{ fontSize: 12.5, fontWeight: 600, color: C.navy }}>{pl.name}</div>
              <div style={{ fontSize: 11, color: C.sub }}>{pl.rating ? `★ ${pl.rating} · ` : ""}{pl.addr}</div>
              {pl.attr && <div style={{ fontSize: 9.5, color: C.faint }} dangerouslySetInnerHTML={{ __html: pl.attr }} />}
            </div>
          </a>
        ))}
      </div>
      <div style={{ fontSize: 10.5, color: C.faint, marginTop: 8 }}>Place data, photos & ratings © Google — served through the <a href="https://developers.google.com/maps/documentation/places/web-service" target="_blank" rel="noopener noreferrer">Places API</a> under <a href="https://cloud.google.com/maps-platform/terms" target="_blank" rel="noopener noreferrer">Google Maps Platform terms</a>.</div>
    </div>
  );
}

function NarrativeButton({ p, a, iq, lang }) {
  const [memo, setMemo] = useState(""); const [busy, setBusy] = useState(false);
  const run = async () => {
    if (busy) return; setBusy(true); setMemo("");
    try {
      const prompt = `Write a concise (max 180 words) real-estate investment memo in ${lang}. Property: ${p.type} in ${p.city}, ${p.country}; price ${fmt(a.basePrice, a.cur)}; rent ${fmt(clamp(p.potentialRent, LIM.money), a.cur)}/mo; cap rate ${pct(a.capRate)}; cash-on-cash ${pct(a.cocMortgage)}; DSCR ${isFinite(a.dscr) ? a.dscr.toFixed(2) : "n/a"}; monthly cash flow ${fmt(a.cashFlowMortgage, a.cur)}; internal score ${iq.score}/100 (${iq.grade}). Flagged risks: ${iq.risks.join(" ") || "none"}. Balanced professional tone; end with one concrete verification step; no financial-advice claims.`;
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model: "claude-sonnet-4-6", max_tokens: 1000, messages: [{ role: "user", content: prompt }] }),
      });
      const data = await res.json();
      setMemo((data.content || []).map((b) => (b.type === "text" ? b.text : "")).join("\n") || "—");
    } catch { setMemo("Connection issue — try again."); }
    setBusy(false);
  };
  return (
    <div style={{ marginTop: 12 }}>
      <Btn ghost onClick={run} disabled={busy}>{busy ? "…" : "✦ Generate AI memo"}</Btn>
      {memo && <div style={{ marginTop: 10, fontSize: 13, lineHeight: 1.65, color: C.ink, whiteSpace: "pre-wrap", borderInlineStart: `3px solid ${C.champ}`, paddingInlineStart: 12 }}>{memo}</div>}
    </div>
  );
}

/* ---------------- assistant persona: Maya Laurent (illustrated portrait — always renders) ---------------- */
const Avatar = ({ size = 40 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" aria-label="Maya Laurent, ML Investments concierge">
    <defs>
      <linearGradient id="avBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#F5CE84" /><stop offset="1" stopColor="#B98BD8" />
      </linearGradient>
    </defs>
    <circle cx="32" cy="32" r="32" fill="url(#avBg)" />
    {/* hair */}
    <path d="M32 10c-11 0-17 8-17 17 0 6 1 10 1 15 0 4 3 7 3 7 1-7 0-13 2-18 6 2 16 2 22 0 2 5 1 11 2 18 0 0 3-3 3-7 0-5 1-9 1-15 0-9-6-17-17-17z" fill="#3B2A22" />
    {/* face */}
    <ellipse cx="32" cy="30" rx="11" ry="12" fill="#EFC3A2" />
    {/* eyes + smile */}
    <circle cx="27.5" cy="29" r="1.4" fill="#2E2018" /><circle cx="36.5" cy="29" r="1.4" fill="#2E2018" />
    <path d="M28 35.5c2.5 2 5.5 2 8 0" stroke="#B26A4E" strokeWidth="1.5" strokeLinecap="round" fill="none" />
    {/* earrings */}
    <circle cx="20.6" cy="33" r="1.3" fill="#E8B84B" /><circle cx="43.4" cy="33" r="1.3" fill="#E8B84B" />
    {/* blazer */}
    <path d="M14 64c1-12 8-18 18-18s17 6 18 18z" fill="#0A2540" />
    <path d="M32 46l-4 6 4 8 4-8z" fill="#fff" />
    <path d="M32 46l-4 6 4 3 4-3z" fill="#EDF3FE" />
  </svg>
);

/* ---------------- multilingual AI concierge (Claude API) ---------------- */
function ChatWidget({ t, lang, ctx }) {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const endRef = useRef(null);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, open]);

  const send = async () => {
    const text = sanitize(draft, LIM.chat).trim();
    if (!text || busy) return;
    const next = [...msgs, { role: "user", content: text }].slice(-LIM.chatTurns);
    setMsgs(next); setDraft(""); setBusy(true);
    try {
      const sys = `You are "Maya Laurent", the multilingual real-estate investment concierge of ML Investments. Always reply in the same language the user writes in (current interface language: ${lang}). Be concise, warm and precise. You may explain mortgages, taxes, licenses, foreign-ownership rules, rental metrics (cap rate, DSCR, cash-on-cash) and how to verify data with official sources. Always remind users that figures change and to verify with lenders/notaries/authorities. Never claim to give financial, legal or tax advice; never ask for personal or banking credentials. Current context the user is looking at: ${sanitize(ctx, 300)}.`;
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-6", max_tokens: 1000,
          messages: [
            { role: "user", content: sys },
            { role: "assistant", content: "Understood. I am Maison and will follow those rules." },
            ...next,
          ],
        }),
      });
      const data = await res.json();
      const reply = (data.content || []).map((b) => (b.type === "text" ? b.text : "")).filter(Boolean).join("\n") || "…";
      setMsgs((m2) => [...m2, { role: "assistant", content: reply }].slice(-LIM.chatTurns));
    } catch {
      setMsgs((m2) => [...m2, { role: "assistant", content: "Connection issue — please try again in a moment." }]);
    }
    setBusy(false);
  };

  return (
    <div style={{ position: "fixed", right: 20, bottom: 20, zIndex: 60 }}>
      {open && (
        <div style={{
          width: 340, height: 460, background: "#fff", border: `1px solid ${C.border}`, borderRadius: 18,
          boxShadow: "0 16px 48px rgba(10,37,64,0.22)", display: "flex", flexDirection: "column", overflow: "hidden", marginBottom: 12,
        }}>
          <div style={{ padding: "12px 16px", background: C.navy, color: "#fff", display: "flex", alignItems: "center", gap: 11 }}>
            <div style={{ borderRadius: "50%", border: "2px solid rgba(255,255,255,0.85)", lineHeight: 0 }}><Avatar size={40} /></div>
            <div>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 18, fontWeight: 700, letterSpacing: "0.02em" }}>Maya Laurent</div>
              <div style={{ fontSize: 10.5, opacity: 0.85 }}>{t.chatT} · {t.chatD}</div>
            </div>
          </div>
          <div style={{ flex: 1, overflowY: "auto", padding: 14, display: "flex", flexDirection: "column", gap: 10, background: C.surface }}>
            {msgs.length === 0 && (
              <div style={{ fontSize: 12.5, color: C.sub, lineHeight: 1.6, background: "#fff", borderRadius: 12, padding: 12, border: `1px solid ${C.border}` }}>
                🌍 {t.chatPh}
              </div>
            )}
            {msgs.map((m2, i) => (
              <div key={i} style={{
                alignSelf: m2.role === "user" ? "flex-end" : "flex-start", maxWidth: "85%",
                background: m2.role === "user" ? C.sapphire : "#fff",
                color: m2.role === "user" ? "#fff" : C.ink,
                border: m2.role === "user" ? "none" : `1px solid ${C.border}`,
                borderRadius: 13, padding: "9px 12px", fontSize: 13, lineHeight: 1.55, whiteSpace: "pre-wrap",
              }}>{m2.content}</div>
            ))}
            {busy && <div style={{ fontSize: 12, color: C.faint }}>{t.thinking}</div>}
            <div ref={endRef} />
          </div>
          <div style={{ display: "flex", gap: 8, padding: 10, borderTop: `1px solid ${C.border}`, background: "#fff" }}>
            <input value={draft} maxLength={LIM.chat} placeholder={t.chatPh}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              style={{ ...inputStyle, flex: 1 }} />
            <Btn onClick={send} disabled={busy} style={{ padding: "10px 14px" }}>{t.send}</Btn>
          </div>
        </div>
      )}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8 }}>
        {!open && (
          <div style={{ background: "#fff", border: `1px solid ${C.champ}`, color: C.navy, fontSize: 12, fontWeight: 700, letterSpacing: "0.05em", padding: "7px 14px", borderRadius: 999, boxShadow: "0 6px 20px rgba(10,37,64,0.14)" }}>
            Chat with us
          </div>
        )}
        <button onClick={() => setOpen(!open)} aria-label="Chat with us — Maya Laurent" style={{
          width: 66, height: 66, borderRadius: "50%", border: "none", cursor: "pointer", padding: 3,
          background: `conic-gradient(from 210deg, ${C.champ}, #EFE3C6, ${C.navy}, ${C.champ})`,
          boxShadow: "0 10px 28px rgba(10,37,64,0.28)",
        }}>
          <span style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", height: "100%", borderRadius: "50%", background: "#fff", overflow: "hidden" }}>
            {open ? <span style={{ fontSize: 20, color: C.navy }}>✕</span> : <Avatar size={56} />}
          </span>
        </button>
      </div>
    </div>
  );
}

/* ================================================================
   MAIN APP
   ================================================================ */
export default function MLInvestments() {
  const [lang, setLang] = useState("en");
  const t = I18N[lang] || I18N.en;
  const dir = lang === "ar" ? "rtl" : "ltr";

  const [tab, setTab] = useState("property");
  const [p, setP] = useState(blankProject());
  const [saved, setSaved] = useState([]);
  const [mode, setMode] = useState("mortgage");
  const [heroIdx, setHeroIdx] = useState(0);
  const [secOpen, setSecOpen] = useState(false);
  const [cfgOpen, setCfgOpen] = useState(false);
  const [installOpen, setInstallOpen] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [installed, setInstalled] = useState(false);
  const isIOS = typeof navigator !== "undefined" && /iphone|ipad|ipod/i.test(navigator.userAgent);
  const isStandalone = typeof window !== "undefined" &&
    (window.matchMedia?.("(display-mode: standalone)").matches || window.navigator.standalone === true);

  useEffect(() => {
    // Register the service worker once the app is actually hosted (a real origin,
    // not this preview sandbox) — service workers require https:// or localhost.
    if ("serviceWorker" in navigator && window.location.protocol === "https:") {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
    const onPrompt = (e) => { e.preventDefault(); setDeferredPrompt(e); };
    const onInstalled = () => { setInstalled(true); setDeferredPrompt(null); };
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  const triggerInstall = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      setDeferredPrompt(null);
    } else {
      setInstallOpen(true); // no native prompt available (iOS Safari, or criteria not yet met) — show manual steps
    }
  };
  const [mapsKey, setMapsKey] = useState("");
  const [fxOpen, setFxOpen] = useState(false);
  const [nearbySel, setNearbySel] = useState(null);

  /* global search */
  const [query, setQuery] = useState("Dubai, United Arab Emirates");
  const [drop, setDrop] = useState(false);
  const [history, setHistory] = useState([]);
  useEffect(() => {
    let dead = false;
    (async () => {
      try {
        const r = await window.storage.get("search-history");
        if (!dead && r && r.value) setHistory(JSON.parse(r.value));
      } catch { /* no history yet — fresh visitor */ }
    })();
    return () => { dead = true; };
  }, []);
  const pushHistory = async (city, country) => {
    setHistory((h) => {
      const entry = { city, country, t: Date.now() };
      const next = [entry, ...h.filter((x) => !(x.city === city && x.country === country))].slice(0, 8);
      window.storage.set("search-history", JSON.stringify(next)).catch(() => {});
      return next;
    });
  };

  /* filters */
  const [flt, setFlt] = useState({ type: "all", priceMin: "", priceMax: "", yearMin: "", yearMax: "", beds: "", area: "" });

  /* fx converter */
  const [fx, setFx] = useState({ amount: 100000, from: "USD", to: "EUR", override: null });

  /* calculators */
  const [mc, setMc] = useState({ amount: 1500000, rate: 4.49, years: 25, country: "United Arab Emirates" });
  const [tc, setTc] = useState({ price: 2000000, country: "United Arab Emirates", tt: MARKETS["United Arab Emirates"].tt, notaryPct: MARKETS["United Arab Emirates"].notaryPct, legal: 5000, inspection: 1500, licenses: 1200 });
  const [bc, setBc] = useState({ income: 400000, debtsMo: 2000, down: 400000, rate: 4.49, years: 25, taxYr: 0, heatMo: 600, country: "United Arab Emirates" });

  const set = (k, v) => setP((x) => ({ ...x, [k]: v }));
  const setImg = (i, v) => setP((x) => { const im = [...x.images]; im[i] = sanitize(v, LIM.url); return { ...x, images: im }; });
  const selectMarket = (country, city) => {
    const m2 = MARKETS[country];
    setP((x) => ({
      ...x, country, city: city || m2.cities[0] || "",
      transferTaxPct: m2.tt, notaryPct: m2.notaryPct,
      bank: m2.banks[0].n, rate: m2.banks[0].r, downPct: Math.max(x.downPct, m2.minDown),
      cityPriceM2: m2.pm2, cityRentM2: Math.round((m2.pm2 * 0.06) / 12),
      landPrice: Math.round(m2.pm2 * 40), buildingPrice: Math.round(m2.pm2 * 160),
      potentialRent: Math.round((m2.pm2 * 200 * 0.06) / 12), propertyTaxYr: Math.round(m2.pm2 * 200 * 0.006),
    }));
    setQuery(city ? `${city}, ${country}` : country);
    setDrop(false); setNearbySel(null);
    pushHistory(city || "", country);
  };
  const setBank = (name) => {
    const b = MARKETS[p.country].banks.find((x) => x.n === name);
    setP((x) => ({ ...x, bank: name, rate: b ? b.r : x.rate }));
  };
  const a = useMemo(() => analyze(p), [p]);
  const m = MARKETS[p.country];
  const loc = [p.address, p.neighborhood, p.city, p.country].filter(Boolean).join(", ");
  const cfNow = mode === "mortgage" ? a.cashFlowMortgage : a.cashFlowCash;
  const breakEvenNow = mode === "mortgage" ? a.breakEvenRent : a.opexMo / ((1 - clamp(p.vacancyPct, LIM.pct) / 100) || 1);

  const saveProject = () => {
    if (saved.length >= 12) return;
    const named = { ...p, name: sanitize(p.name) || `${p.city || p.country} · ${saved.length + 1}` };
    setSaved((s) => [...s, named]); setTab("compare");
  };

  const results = useMemo(() => {
    const q = sanitize(query, 60).toLowerCase().trim();
    if (!q) return [];
    return CITY_INDEX.filter(({ city, country }) =>
      city.toLowerCase().includes(q) || country.toLowerCase().includes(q) ||
      `${city}, ${country}`.toLowerCase().includes(q)
    ).slice(0, 12);
  }, [query]);

  const listings = useMemo(() => {
    const raw = genListings(p.city, p.country);
    return raw.filter((l) =>
      (flt.type === "all" || l.type === flt.type) &&
      (flt.priceMin === "" || l.price >= Number(flt.priceMin)) &&
      (flt.priceMax === "" || l.price <= Number(flt.priceMax)) &&
      (flt.yearMin === "" || l.year >= Number(flt.yearMin)) &&
      (flt.yearMax === "" || l.year <= Number(flt.yearMax)) &&
      (flt.beds === "" || l.beds >= Number(flt.beds)) &&
      (flt.area === "" || l.area >= Number(flt.area))
    );
  }, [p.city, p.country, flt]);

  const loadListing = (l) => {
    setP((x) => ({
      ...x, name: `${l.name} — ${p.city}`, address: l.addr || x.address, type: l.type === "condo" || l.type === "villa" || l.type === "house" || l.type === "plex" ? l.type : l.type,
      status: l.status, buildingArea: l.area, landArea: Math.round(l.area * 2.2),
      landPrice: Math.round(l.price * 0.25), buildingPrice: Math.round(l.price * 0.75),
      rooms: Math.max(1, l.beds), bathrooms: Math.max(1, l.baths), parking: l.parking,
      yearBuilt: l.year, potentialRent: l.rent,
    }));
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTab("analyze");
  };

  /* fx math */
  const fxRate = fx.override != null ? clamp(fx.override, { min: 0, max: 1e9 }) : (FX_BASE[fx.to] / FX_BASE[fx.from]);
  const fxOut = clamp(fx.amount, LIM.money) * fxRate;

  /* calculators math */
  const mPay = (P, rate, yrs) => { const r = rate / 100 / 12, n = yrs * 12; return P > 0 && r > 0 ? (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1) : P > 0 ? P / n : 0; };
  const mcCur = MARKETS[mc.country].cur;
  const mcPmt = mPay(clamp(mc.amount, LIM.money), clamp(mc.rate, LIM.rate), clamp(mc.years, LIM.years));
  const mcTotal = mcPmt * clamp(mc.years, LIM.years) * 12;
  const tcCur = MARKETS[tc.country].cur;
  const tcPrice = clamp(tc.price, LIM.money);
  const tcTT = (tcPrice * clamp(tc.tt, LIM.pct)) / 100;
  const tcNot = (tcPrice * clamp(tc.notaryPct, LIM.pct)) / 100;
  const tcTotal = tcTT + tcNot + clamp(tc.legal, LIM.money) + clamp(tc.inspection, LIM.money) + clamp(tc.licenses, LIM.money);
  const bcCur = MARKETS[bc.country].cur;
  const bcIncomeMo = clamp(bc.income, LIM.money) / 12;
  const gdsRoom = bcIncomeMo * 0.39 - clamp(bc.taxYr, LIM.money) / 12 - clamp(bc.heatMo, LIM.money);
  const tdsRoom = bcIncomeMo * 0.44 - clamp(bc.taxYr, LIM.money) / 12 - clamp(bc.heatMo, LIM.money) - clamp(bc.debtsMo, LIM.money);
  const maxPmt = Math.max(0, Math.min(gdsRoom, tdsRoom));
  const bcR = clamp(bc.rate, LIM.rate) / 100 / 12, bcN = clamp(bc.years, LIM.years) * 12;
  const maxLoan = bcR > 0 ? maxPmt * (Math.pow(1 + bcR, bcN) - 1) / (bcR * Math.pow(1 + bcR, bcN)) : maxPmt * bcN;
  const maxPrice = maxLoan + clamp(bc.down, LIM.money);

  /* compare */
  const comparisons = saved.map((sp) => ({ p: sp, a: analyze(sp) }));
  const best = (key, dirn = "max") => {
    if (comparisons.length < 2) return null;
    let idx = 0;
    comparisons.forEach((c, i) => { const v = c.a[key], b = comparisons[idx].a[key]; if ((dirn === "max" && v > b) || (dirn === "min" && v < b)) idx = i; });
    return idx;
  };
  const bCF = best("cashFlowMortgage"), bCap = best("capRate"), bCoC = best("cocMortgage"),
    bCash = best("cashNeeded", "min"), bEq = best("equityAtTerm");
  const scores = comparisons.map((c, i) => (i === bCF) + (i === bCap) + (i === bCoC) + (i === bCash) + (i === bEq));
  const winner = comparisons.length > 1 ? scores.indexOf(Math.max(...scores)) : -1;

  const tabBtn = (active) => ({
    padding: "9px 16px", borderRadius: 9, border: "none", cursor: "pointer",
    fontSize: 12.5, fontWeight: 600, fontFamily: "inherit", letterSpacing: "0.03em",
    background: active ? C.navy : "transparent",
    color: active ? "#fff" : C.sub, transition: "all .15s",
  });
  const heroImgSel = p.images.filter(Boolean)[heroIdx] || p.images.filter(Boolean)[0];
  const taxSheet = TAX_SHEETS[p.country] || genericTaxSheet(p.country);
  const iq = intelligence(a, p, mode);
  const typeOpts = [{ value: "all", label: t.all }, ...TYPE_KEYS.map((k) => ({ value: k, label: t[k] }))];

  return (
    <div dir={dir} style={{
      minHeight: "100vh", fontFamily: "'Jost', 'Inter', system-ui, sans-serif", color: C.ink,
      ...wallpaper(p.country),
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Jost:wght@400;500;600&display=swap');
        input:focus, select:focus, textarea:focus { border-color:${C.sapphire} !important; box-shadow:0 0 0 3px ${C.soft}; }
        input[type=number]::-webkit-inner-spin-button { opacity:.3 }
        ::selection { background:${C.soft}; }
        button:focus-visible, a:focus-visible { outline:2px solid ${C.sapphire}; outline-offset:2px; }
        a { color:${C.sapphire}; }
        @media (prefers-reduced-motion: reduce) { * { transition:none !important } }
      `}</style>

      {/* ---------------- header ---------------- */}
      <header style={{
        display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12,
        padding: "14px 26px", borderBottom: `1px solid ${C.border}`,
        background: "rgba(255,255,255,0.88)", backdropFilter: "blur(10px)", position: "sticky", top: 0, zIndex: 30,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Logo />
          <div>
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 21, fontWeight: 700, letterSpacing: "0.06em", color: C.navy }}>
              ML INVESTMENTS
            </div>
            <div style={{ fontSize: 9.5, color: C.sub, letterSpacing: "0.3em", textTransform: "uppercase" }}>Global Property Intelligence</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          <nav style={{ display: "flex", gap: 2, background: C.surface, padding: 4, borderRadius: 11, border: `1px solid ${C.border}` }}>
            {[["property", t.prop], ["analyze", t.ana], ["calc", t.calc], ["compare", `${t.cmp}${saved.length ? ` · ${saved.length}` : ""}`]].map(([k, l]) => (
              <button key={k} style={tabBtn(tab === k)} onClick={() => setTab(k)}>{l}</button>
            ))}
          </nav>
          <select value={lang} onChange={(e) => setLang(e.target.value)} aria-label="Language"
            style={{ ...inputStyle, width: "auto", padding: "9px 10px", fontSize: 12.5 }}>
            {LANGS.map(([code, name]) => <option key={code} value={code}>{name}</option>)}
          </select>
          <button onClick={() => setCfgOpen(true)} title="Integrations" style={{ ...inputStyle, width: "auto", cursor: "pointer", fontWeight: 600, color: "#44586F" }}>⚙</button>
          <button onClick={() => setFxOpen(true)} style={{ ...inputStyle, width: "auto", cursor: "pointer", fontWeight: 600, color: C.sapphire }}>⇄ {t.fx}</button>
          <button onClick={() => setSecOpen(true)} style={{ ...inputStyle, width: "auto", cursor: "pointer", fontWeight: 600, color: C.green }}>🔒 {t.priv}</button>
          {!installed && !isStandalone && (
            <button onClick={triggerInstall} style={{ ...inputStyle, width: "auto", cursor: "pointer", fontWeight: 700, color: "#fff", background: C.navy, border: `1px solid ${C.navy}` }}>
              ⬇ Install app
            </button>
          )}
        </div>
      </header>
      <div style={{ height: 2, background: `linear-gradient(90deg, ${C.navy}, ${C.sapphire} 55%, ${C.champ})`, position: "sticky", top: 0, zIndex: 29 }} />

      {/* ---------------- FX modal ---------------- */}
      {fxOpen && (
        <div onClick={() => setFxOpen(false)} style={{ position: "fixed", inset: 0, background: "rgba(10,37,64,0.4)", zIndex: 50, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: "#fff", borderRadius: 18, padding: 26, maxWidth: 440, width: "100%", boxShadow: "0 24px 64px rgba(10,37,64,0.25)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, color: C.navy, fontWeight: 600 }}>⇄ {t.fx}</div>
              <button onClick={() => setFxOpen(false)} style={{ border: "none", background: "none", color: C.faint, fontSize: 17, cursor: "pointer" }}>✕</button>
            </div>
            <Field label={t.amount}><Num value={fx.amount} onChange={(v) => setFx({ ...fx, amount: v })} /></Field>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <Field label={t.from}><Sel value={fx.from} onChange={(v) => setFx({ ...fx, from: v, override: null })} options={Object.keys(FX_BASE)} /></Field>
              <Field label={t.to}><Sel value={fx.to} onChange={(v) => setFx({ ...fx, to: v, override: null })} options={Object.keys(FX_BASE)} /></Field>
            </div>
            <Field label={`1 ${fx.from} =`} hint={t.rateN}>
              <Num value={Number(fxRate.toPrecision(6))} onChange={(v) => setFx({ ...fx, override: v })} suffix={fx.to} step={0.0001} limit={{ min: 0, max: 1e9 }} />
            </Field>
            <div style={{ borderTop: `1px solid ${C.border}`, paddingTop: 14, textAlign: "center" }}>
              <div style={{ fontSize: 12, color: C.sub }}>{fmt(clamp(fx.amount, LIM.money), fx.from)} =</div>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 34, color: C.sapphire, fontWeight: 700 }}>
                {fmt(fxOut, fx.to, 2)}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ---------------- integrations (⚙) modal ---------------- */}
      {cfgOpen && (
        <div onClick={() => setCfgOpen(false)} style={{ position: "fixed", inset: 0, background: "rgba(10,37,64,0.4)", zIndex: 50, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: "#fff", borderRadius: 18, padding: 26, maxWidth: 560, width: "100%", boxShadow: "0 24px 64px rgba(10,37,64,0.25)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, color: C.navy, fontWeight: 700 }}>⚙ Integrations — modular providers</div>
              <button onClick={() => setCfgOpen(false)} style={{ border: "none", background: "none", color: C.faint, fontSize: 17, cursor: "pointer" }}>✕</button>
            </div>
            <Field label="Google Maps Platform API key"
              hint="Enables the official Maps JavaScript SDK, Geocoding, Places API (details, ratings, Place Photos with attribution), Static Maps satellite and Street View. Kept in memory only — never stored or sent anywhere except Google. Restrict the key by HTTP referrer in your Google Cloud console.">
              <input style={inputStyle} value={mapsKey} maxLength={80} placeholder="AIza…"
                onChange={(e) => setMapsKey(sanitize(e.target.value, 80).replace(/[^A-Za-z0-9_\-]/g, ""))} />
            </Field>
            <div style={{ display: "grid", gap: 8, marginTop: 6 }}>
              {[
                ["Google Maps Platform", mapsKey ? "Connected" : "Fallback: Google embed", mapsKey ? C.teal : C.faint, "JS SDK · Geocoding · Places & Photos · Static Maps · Street View"],
                ["Listings / MLS API", ListingsProvider.live ? ListingsProvider.name : "Not connected", ListingsProvider.live ? C.teal : C.faint, ListingsProvider.note],
                ["Developer / contractor API", DeveloperProvider.live ? DeveloperProvider.name : "Not connected", DeveloperProvider.live ? C.teal : C.faint, DeveloperProvider.note],
                ["AI analysis engine", "Active", C.teal, "Investment score, ROI & yield metrics, risk assessment, narrative memo"],
              ].map(([n2, st2, col, d2]) => (
                <div key={n2} style={{ border: `1px solid ${C.border}`, borderRadius: 12, padding: "10px 14px", display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center" }}>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: C.navy }}>{n2}</div>
                    <div style={{ fontSize: 11, color: C.sub, lineHeight: 1.5 }}>{d2}</div>
                  </div>
                  <span style={{ fontSize: 11, fontWeight: 700, color: col, whiteSpace: "nowrap" }}>{st2}</span>
                </div>
              ))}
            </div>
            <div style={{ fontSize: 11, color: C.faint, marginTop: 12, lineHeight: 1.6 }}>
              All external content is retrieved through official APIs, cached briefly in memory, attributed where required, and displayed under each provider's licensing terms. The app never scrapes Google Images or Google Maps.
            </div>
            <div style={{ borderTop: `1px solid ${C.border}`, marginTop: 14, paddingTop: 12 }}>
              <Label>Official API documentation & terms</Label>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginTop: 4 }}>
                {[
                  ["Maps JavaScript API", "https://developers.google.com/maps/documentation/javascript"],
                  ["Geocoding API", "https://developers.google.com/maps/documentation/geocoding"],
                  ["Places API", "https://developers.google.com/maps/documentation/places/web-service"],
                  ["Place Photos", "https://developers.google.com/maps/documentation/places/web-service/photos"],
                  ["Static Maps API", "https://developers.google.com/maps/documentation/maps-static"],
                  ["Street View Static API", "https://developers.google.com/maps/documentation/streetview"],
                  ["Google Maps Platform ToS", "https://cloud.google.com/maps-platform/terms"],
                ].map(([n3, u3]) => (
                  <a key={n3} href={u3} target="_blank" rel="noopener noreferrer" style={{
                    fontSize: 11, padding: "5px 11px", borderRadius: 999, border: `1px solid ${C.borderD}`,
                    color: C.navy, background: "#fff", textDecoration: "none",
                  }}>{n3} ↗</a>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ---------------- install app modal ---------------- */}
      {installOpen && (
        <div onClick={() => setInstallOpen(false)} style={{ position: "fixed", inset: 0, background: "rgba(10,37,64,0.4)", zIndex: 50, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: "#fff", borderRadius: 18, padding: 26, maxWidth: 480, width: "100%", boxShadow: "0 24px 64px rgba(10,37,64,0.25)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, color: C.navy, fontWeight: 700 }}>⬇ Add to Home Screen</div>
              <button onClick={() => setInstallOpen(false)} style={{ border: "none", background: "none", color: C.faint, fontSize: 17, cursor: "pointer" }}>✕</button>
            </div>
            <div style={{ fontSize: 12.5, color: C.sub, marginBottom: 14 }}>No app store needed — this installs the site itself as an app icon, with its own window and offline support.</div>
            {isIOS ? (
              <ol style={{ fontSize: 13.5, color: C.ink, lineHeight: 2, paddingInlineStart: 20, margin: 0 }}>
                <li>Open this page in <strong>Safari</strong> (required — other iOS browsers can't install).</li>
                <li>Tap the <strong>Share</strong> icon (square with an arrow) in the toolbar.</li>
                <li>Scroll down and tap <strong>"Add to Home Screen."</strong></li>
                <li>Tap <strong>Add</strong> — the ML Investments icon appears on your Home Screen.</li>
              </ol>
            ) : (
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: C.navy, marginBottom: 4 }}>Android (Chrome)</div>
                <ol style={{ fontSize: 13.5, color: C.ink, lineHeight: 1.9, paddingInlineStart: 20, margin: "0 0 12px" }}>
                  <li>Tap the <strong>⋮</strong> menu, top-right.</li>
                  <li>Tap <strong>"Install app"</strong> or <strong>"Add to Home screen."</strong></li>
                </ol>
                <div style={{ fontSize: 12, fontWeight: 700, color: C.navy, marginBottom: 4 }}>Desktop (Chrome / Edge)</div>
                <ol style={{ fontSize: 13.5, color: C.ink, lineHeight: 1.9, paddingInlineStart: 20, margin: 0 }}>
                  <li>Click the <strong>install icon</strong> (⊕ or a monitor with an arrow) in the address bar.</li>
                  <li>Or open the <strong>⋮</strong> menu → <strong>"Install ML Investments…"</strong></li>
                </ol>
              </div>
            )}
            <div style={{ fontSize: 11, color: C.faint, marginTop: 14, lineHeight: 1.55, borderTop: `1px solid ${C.border}`, paddingTop: 10 }}>
              This requires the app to be hosted at a real https:// address with its manifest.json and sw.js served from the site root — it won't trigger inside a preview sandbox.
            </div>
          </div>
        </div>
      )}

      {/* ---------------- security modal ---------------- */}
      {secOpen && (
        <div onClick={() => setSecOpen(false)} style={{ position: "fixed", inset: 0, background: "rgba(10,37,64,0.4)", zIndex: 50, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: "#fff", borderRadius: 18, padding: 26, maxWidth: 540, width: "100%", boxShadow: "0 24px 64px rgba(10,37,64,0.25)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, color: C.navy, fontWeight: 600 }}>🔒 Security & privacy</div>
              <button onClick={() => setSecOpen(false)} style={{ border: "none", background: "none", color: C.faint, fontSize: 17, cursor: "pointer" }}>✕</button>
            </div>
            <div style={{ fontSize: 13, color: C.sub, lineHeight: 1.7 }}>
              <p><strong style={{ color: C.ink }}>All local.</strong> Calculations run in your browser; nothing you type is uploaded or stored — no accounts, no cookies, no database to breach.</p>
              <p><strong style={{ color: C.ink }}>Hardened inputs.</strong> Numbers are bounded, text sanitized and length-capped, URLs validated to http/https only — blocking script-injection attempts.</p>
              <p><strong style={{ color: C.ink }}>Sandboxed embeds.</strong> Nearby-services maps load in sandboxed frames with restricted permissions; external links open with <code>noopener</code>.</p>
              <p><strong style={{ color: C.ink }}>Concierge chat.</strong> Messages go only to the AI model to generate a reply — never share passwords, banking or ID numbers in chat; it will never ask.</p>
              <p><strong style={{ color: C.ink }}>Your part:</strong> use the official site over HTTPS and keep your browser updated. No system can honestly promise to "block all hackers" — this design removes what attackers target instead.</p>
            </div>
          </div>
        </div>
      )}

      {/* ================= PROPERTY TAB ================= */}
      {tab === "property" && (
        <main style={{ maxWidth: 1180, margin: "0 auto", padding: "34px 24px 80px" }}>

          {/* ---- 1 · global search hero ---- */}
          <div style={{ textAlign: "center", padding: "26px 0 8px" }}>
            <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 42, fontWeight: 600, color: C.navy, margin: 0, textShadow: "0 1px 0 #fff" }}>
              {t.heroT}
            </h1>
            <div style={{ fontSize: 14, color: C.sub, marginTop: 6 }}>{t.heroS}</div>
          </div>
          <div style={{ maxWidth: 640, margin: "18px auto 8px", position: "relative" }}
            onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setDrop(false); }}>
            <input
              value={query} maxLength={60} placeholder={t.searchPh}
              onChange={(e) => { setQuery(sanitize(e.target.value, 60)); setDrop(true); }}
              onFocus={() => setDrop(true)}
              style={{
                ...inputStyle, padding: "16px 20px", fontSize: 15.5, borderRadius: 999,
                boxShadow: "0 8px 32px rgba(10,37,64,0.12)", border: `1.5px solid ${C.borderD}`,
              }} />
            <span style={{ position: "absolute", insetInlineEnd: 20, top: 16, fontSize: 17, color: C.faint }}>🔎</span>
            {drop && query.trim().length === 0 && history.length > 0 && (
              <div style={{
                position: "absolute", top: 58, insetInlineStart: 0, insetInlineEnd: 0, background: "#fff",
                border: `1px solid ${C.border}`, borderRadius: 14, boxShadow: "0 16px 48px rgba(10,37,64,0.16)",
                overflow: "hidden", zIndex: 25, textAlign: "start",
              }}>
                <div style={{ padding: "9px 18px 4px", fontSize: 10.5, letterSpacing: "0.1em", textTransform: "uppercase", color: C.sub, fontWeight: 700 }}>Recent searches</div>
                {history.map(({ city, country }, i) => (
                  <button key={i} onClick={() => selectMarket(country, city)} style={{
                    display: "flex", justifyContent: "space-between", width: "100%", padding: "10px 18px",
                    border: "none", background: "none", cursor: "pointer", fontFamily: "inherit", fontSize: 13.5, color: C.ink,
                  }}>
                    <span>🕐 {city ? `${city}` : `🌐 ${country}`}{city && <span style={{ color: C.faint }}> — {country}</span>}</span>
                    <span style={{ fontSize: 11, color: C.sapphire }}>{MARKETS[country].cur}</span>
                  </button>
                ))}
              </div>
            )}
            {drop && results.length > 0 && (
              <div style={{
                position: "absolute", top: 58, insetInlineStart: 0, insetInlineEnd: 0, background: "#fff",
                border: `1px solid ${C.border}`, borderRadius: 14, boxShadow: "0 16px 48px rgba(10,37,64,0.16)",
                overflow: "hidden", zIndex: 25, textAlign: "start",
              }}>
                {results.map(({ city, country }, i) => (
                  <button key={i} onClick={() => selectMarket(country, city)} style={{
                    display: "flex", justifyContent: "space-between", width: "100%", padding: "11px 18px",
                    border: "none", background: "none", cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
                    borderTop: i ? `1px solid ${C.border}` : "none", color: C.ink,
                  }}>
                    <span>{city ? `${city}` : `🌐 ${country}`}{city && <span style={{ color: C.faint }}> — {country}</span>}</span>
                    <span style={{ fontSize: 11, color: C.sapphire }}>{MARKETS[country].cur}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
          {history.length > 0 && (
            <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 7, marginBottom: 4 }}>
              {history.slice(0, 6).map(({ city, country }, i) => (
                <button key={i} onClick={() => selectMarket(country, city)} style={{
                  fontSize: 11.5, padding: "5px 12px", borderRadius: 999, border: `1px solid ${C.border}`,
                  background: "#fff", color: "#44586F", cursor: "pointer", fontFamily: "inherit",
                }}>🕐 {city || country}</button>
              ))}
            </div>
          )}
          <div style={{ textAlign: "center", fontSize: 12, color: C.sub, marginBottom: 24 }}>
            <strong style={{ color: C.navy }}>{p.city ? `${p.city}, ` : ""}{p.country}</strong> — {m.own}
          </div>

          {/* ---- 2 · location & neighbourhood (first thing) ---- */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(330px, 1fr))", gap: 18, marginBottom: 18 }}>
            <Card title={t.locT}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                <Field label={t.cityL}>
                  {m.cities.length ? <Sel value={p.city} onChange={(v) => set("city", sanitize(v))} options={[...m.cities, p.city && !m.cities.includes(p.city) ? p.city : null].filter(Boolean)} />
                    : <Txt value={p.city} onChange={(v) => set("city", v)} placeholder={t.cityL} />}
                </Field>
                <Field label={t.hoodL}><Txt value={p.neighborhood} onChange={(v) => set("neighborhood", v)} /></Field>
              </div>
              <Field label={t.addr}><Txt value={p.address} onChange={(v) => set("address", v)} placeholder="123 Ocean Drive" /></Field>
              <div style={{ borderRadius: 12, overflow: "hidden", border: `1px solid ${C.border}` }}>
                <iframe title="property-map" src={gmapsEmbed(loc || p.country, lang, true)} width="100%" height="230"
                  style={{ border: 0, display: "block" }} loading="lazy"
                  sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
                  referrerPolicy="no-referrer-when-downgrade" />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8, fontSize: 12.5 }}>
                <span style={{ color: C.teal, fontWeight: 600 }}>🛰 Satellite view</span>
                <a href={gmaps(loc || p.country)} target="_blank" rel="noopener noreferrer">{t.fullMap} →</a>
              </div>
            </Card>

            <Card title={t.near} subtitle={`${p.city || p.country}`}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: 8, marginBottom: 12 }}>
                {NEARBY.map(([icon, label, q]) => (
                  <button key={label} onClick={() => setNearbySel(nearbySel === q ? null : q)} style={{
                    display: "flex", alignItems: "center", gap: 8, padding: "9px 11px", borderRadius: 10,
                    border: `1.5px solid ${nearbySel === q ? C.sapphire : C.border}`,
                    background: nearbySel === q ? C.soft : "#fff", fontSize: 12, color: C.ink,
                    cursor: "pointer", fontFamily: "inherit",
                  }}>
                    <span>{icon}</span><span>{label}</span>
                  </button>
                ))}
              </div>
              <NearbyPanel query={nearbySel} loc={loc || `${p.city}, ${p.country}`} mapsKey={mapsKey} lang={lang} t={t} />
            </Card>
          </div>

          {/* ---- 3 · filters + listings ---- */}
          <Card title={t.listT} subtitle={t.sampleN} style={{ marginBottom: 18 }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(145px, 1fr))", gap: 10, marginBottom: 16 }}>
              <Field label={t.type}><Sel value={flt.type} onChange={(v) => setFlt({ ...flt, type: v })} options={typeOpts} /></Field>
              <Field label={t.priceMin}>
                <Sel value={String(flt.priceMin)} onChange={(v) => setFlt({ ...flt, priceMin: v })}
                  options={[{ value: "", label: "—" }, ...priceLadder(m.pm2).map((x) => ({ value: String(x), label: fmt(x, m.cur) }))]} />
              </Field>
              <Field label={t.priceMax}>
                <Sel value={String(flt.priceMax)} onChange={(v) => setFlt({ ...flt, priceMax: v })}
                  options={[{ value: "", label: "—" }, ...priceLadder(m.pm2).map((x) => ({ value: String(x), label: fmt(x, m.cur) }))]} />
              </Field>
              <Field label={t.yearMin}>
                <Sel value={String(flt.yearMin)} onChange={(v) => setFlt({ ...flt, yearMin: v })}
                  options={[{ value: "", label: "—" }, ...[1980, 1990, 2000, 2010, 2015, 2020, YEAR - 1].map((y) => ({ value: String(y), label: `${y}+` }))]} />
              </Field>
              <Field label={t.yearMax}>
                <Sel value={String(flt.yearMax)} onChange={(v) => setFlt({ ...flt, yearMax: v })}
                  options={[{ value: "", label: "—" }, ...[1990, 2000, 2010, 2015, 2020, YEAR].map((y) => ({ value: String(y), label: `≤ ${y}` }))]} />
              </Field>
              <Field label={t.minBeds}>
                <Sel value={String(flt.beds)} onChange={(v) => setFlt({ ...flt, beds: v })}
                  options={[{ value: "", label: "—" }, ...[1, 2, 3, 4, 5].map((b) => ({ value: String(b), label: `${b}+` }))]} />
              </Field>
              <Field label={`${t.minArea} (m²)`}>
                <Sel value={String(flt.area)} onChange={(v) => setFlt({ ...flt, area: v })}
                  options={[{ value: "", label: "—" }, ...[50, 100, 150, 200, 300, 500].map((x) => ({ value: String(x), label: `${x}+ m²` }))]} />
              </Field>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 14 }}>
              {listings.map((l) => (
                <div key={l.id} style={{ border: `1px solid ${C.border}`, borderRadius: 14, overflow: "hidden", background: "#fff", boxShadow: "0 2px 8px rgba(10,37,64,0.05)" }}>
                  <div style={{ height: 130, background: `${C.surface} url(${l.img}) center/cover` }} />
                  <div style={{ padding: "12px 14px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                      <div style={{ fontWeight: 600, fontSize: 13.5, color: C.navy }}>{l.name}</div>
                      <div style={{ fontSize: 10.5, color: C.sapphire, border: `1px solid ${C.soft}`, background: C.soft, borderRadius: 6, padding: "2px 7px" }}>{t[l.type]}</div>
                    </div>
                    <div style={{ fontSize: 11.5, color: C.sapphire, margin: "2px 0 1px" }}>📍 {l.addr}, {p.city || p.country}</div>
                    <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 21, fontWeight: 700, color: C.sapphire, margin: "2px 0" }}>
                      {fmt(l.price, m.cur)}
                    </div>
                    <div style={{ fontSize: 11.5, color: C.sub }}>
                      {l.beds ? `${l.beds} 🛏 · ` : ""}{l.baths ? `${l.baths} 🛁 · ` : ""}{l.area} m² · {l.year}{l.status === "to-build" ? " · 🏗" : ""}
                    </div>
                    <div style={{ fontSize: 11.5, color: C.green, marginTop: 2 }}>≈ {fmt(l.rent, m.cur)}{t.mo} rent</div>
                    <div style={{ display: "flex", gap: 6, marginTop: 10 }}>
                      <Btn onClick={() => loadListing(l)} style={{ flex: 1, padding: "8px 8px", fontSize: 11.5 }}>{t.load}</Btn>
                    </div>
                  </div>
                </div>
              ))}
              {listings.length === 0 && <div style={{ fontSize: 13, color: C.faint, padding: 20 }}>No sample matches these filters — loosen them a little.</div>}
            </div>
            <div style={{ borderTop: `1px solid ${C.border}`, marginTop: 16, paddingTop: 14 }}>
              <Label>{t.portalsT}</Label>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {(PORTALS[p.country] || []).map(([name, url]) => (
                  <a key={name} href={url} target="_blank" rel="noopener noreferrer" style={{
                    textDecoration: "none", fontSize: 12.5, padding: "8px 14px", borderRadius: 999,
                    border: `1px solid ${C.borderD}`, color: C.navy, background: "#fff", fontWeight: 600,
                  }}>{name} ↗</a>
                ))}
                <a href={`https://www.google.com/search?q=${encodeURIComponent(`real estate listings ${p.city} ${p.country}`)}`} target="_blank" rel="noopener noreferrer" style={{
                  textDecoration: "none", fontSize: 12.5, padding: "8px 14px", borderRadius: 999,
                  border: `1px solid ${C.borderD}`, color: C.sub, background: "#fff",
                }}>Google ↗</a>
              </div>
            </div>
          </Card>

          {/* ---- 4 · property editor ---- */}
          <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 18, marginBottom: 18, alignItems: "stretch" }}>
            <div style={{
              borderRadius: 16, overflow: "hidden", border: `1px solid ${C.border}`, minHeight: 300,
              background: heroImgSel ? `${C.sky} url(${safeUrl(heroImgSel)}) center/cover no-repeat` : `linear-gradient(150deg, ${C.sky}, ${C.violetSoft} 55%, #fff)`,
              position: "relative", display: "flex", alignItems: "flex-end", boxShadow: "0 8px 24px rgba(10,37,64,0.08)",
            }}>
              {!heroImgSel && (
                <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: C.faint }}>
                  <Logo size={64} />
                  <div style={{ fontSize: 12, letterSpacing: "0.16em", textTransform: "uppercase", marginTop: 10 }}>{t.galT}</div>
                </div>
              )}
              <div style={{ width: "100%", padding: "44px 22px 18px", background: "linear-gradient(transparent, rgba(255,255,255,0.62) 30%, rgba(255,255,255,0.94))", backdropFilter: "blur(2px)" }}>
                <div style={{ fontSize: 10.5, letterSpacing: "0.2em", textTransform: "uppercase", color: C.violet, fontWeight: 600 }}>
                  {t[p.type] || p.type} · {p.status === "built" ? "" : "🏗 "}{p.yearBuilt || "—"}
                </div>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 30, fontWeight: 600, color: C.navy, lineHeight: 1.1 }}>
                  {p.name || "Untitled property"}
                </div>
                <div style={{ fontSize: 12.5, color: C.sub }}>{loc || p.country}</div>
              </div>
            </div>

            <Card accent title={t.askT} subtitle={m.own}>
              <Stat l="Land" v={fmt(a.land, a.cur)} />
              <Stat l="Building" v={fmt(a.building, a.cur)} />
              <div style={{ display: "flex", justifyContent: "space-between", padding: "12px 0 4px" }}>
                <span style={{ fontSize: 13, color: C.sub }}>{t.total}</span>
                <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 28, color: C.sapphire, fontWeight: 700 }}>{fmt(a.basePrice, a.cur)}</span>
              </div>
              <Stat l={`/ ${p.areaUnit} (building)`} v={fmt(a.priceM2, a.cur)} />
              <Stat l={`Rent potential ${t.mo}`} v={fmt(clamp(p.potentialRent, LIM.money), a.cur)} />
              <Stat l="Gross yield" v={pct(a.basePrice > 0 ? (clamp(p.potentialRent, LIM.money) * 12 / a.basePrice) * 100 : 0)} />
              <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
                <Btn onClick={() => setTab("analyze")} style={{ flex: 1 }}>{t.run} →</Btn>
                <Btn ghost onClick={saveProject}>{t.save}</Btn>
              </div>
            </Card>
          </div>

          <Card title={t.galT} subtitle="Paste photo URLs licensed from the listing provider or developer. The app never scrapes images — connect a listings API (⚙) for licensed property photos." style={{ marginBottom: 18 }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 10 }}>
              {p.images.map((img, i) => (
                <div key={i}>
                  <button onClick={() => setHeroIdx(i)} style={{
                    width: "100%", height: 92, borderRadius: 10, border: `1.5px solid ${heroIdx === i && img ? C.sapphire : C.border}`,
                    background: img ? `${C.surface} url(${safeUrl(img)}) center/cover` : C.surface, cursor: "pointer", marginBottom: 6,
                    color: C.faint, fontSize: 11,
                  }}>{!img && "Preview"}</button>
                  <Txt value={img} onChange={(v) => setImg(i, v)} placeholder={`Image link ${i + 1}`} len={LIM.url} />
                </div>
              ))}
            </div>
          </Card>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 18, marginBottom: 18 }}>
            <Card title={t.charT}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 8 }}>
                <Field label={t.type}>
                  <Sel value={p.type} onChange={(v) => set("type", v)} options={TYPE_KEYS.map((k) => ({ value: k, label: t[k] }))} />
                </Field>
                <Field label="Status">
                  <Sel value={p.status} onChange={(v) => set("status", v)} options={[{ value: "built", label: "Built" }, { value: "to-build", label: "To be built 🏗" }]} />
                </Field>
                <Field label={`Land (${p.areaUnit})`}><Num value={p.landArea} onChange={(v) => set("landArea", v)} limit={LIM.dim} /></Field>
                <Field label={`Building (${p.areaUnit})`}><Num value={p.buildingArea} onChange={(v) => set("buildingArea", v)} limit={LIM.dim} /></Field>
                <Field label="Land price"><Num value={p.landPrice} onChange={(v) => set("landPrice", v)} prefix={a.sym} step={1000} /></Field>
                <Field label="Building price"><Num value={p.buildingPrice} onChange={(v) => set("buildingPrice", v)} prefix={a.sym} step={1000} /></Field>
                {p.status === "to-build" && <Field label="Construction cost"><Num value={p.constructionCost} onChange={(v) => set("constructionCost", v)} prefix={a.sym} step={1000} /></Field>}
                <Field label="Renovation"><Num value={p.renovation} onChange={(v) => set("renovation", v)} prefix={a.sym} step={500} /></Field>
                <Field label="Rooms"><Num value={p.rooms} onChange={(v) => set("rooms", v)} limit={LIM.small} /></Field>
                <Field label="Bathrooms"><Num value={p.bathrooms} onChange={(v) => set("bathrooms", v)} step={0.5} limit={LIM.small} /></Field>
                <Field label="Parking"><Num value={p.parking} onChange={(v) => set("parking", v)} limit={LIM.small} /></Field>
                <Field label="Ceiling height (m)"><Num value={p.wallHeight} onChange={(v) => set("wallHeight", v)} step={0.05} limit={{ min: 0, max: 30 }} /></Field>
                <Field label="Year built"><Num value={p.yearBuilt} onChange={(v) => set("yearBuilt", v)} limit={{ min: 1800, max: YEAR + 10 }} /></Field>
                <Field label={`Rent ${t.mo}`}><Num value={p.potentialRent} onChange={(v) => set("potentialRent", v)} prefix={a.sym} step={50} /></Field>
              </div>
              <Field label="Project name"><Txt value={p.name} onChange={(v) => set("name", v)} placeholder="Villa Horizon…" /></Field>
              <Field label="Description">
                <textarea rows={3} value={p.description} maxLength={LIM.long}
                  onChange={(e) => set("description", sanitize(e.target.value, LIM.long))}
                  placeholder="Finishes, view, zoning, HOA rules, short-term rental permissions…"
                  style={{ ...inputStyle, resize: "vertical", lineHeight: 1.55 }} />
              </Field>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
                {[`${p.rooms} rooms`, `${p.bathrooms} baths`, `${p.parking} parking`, `${clamp(p.buildingArea, LIM.dim)} ${p.areaUnit}`, `${p.wallHeight} m`, `${p.yearBuilt}`].map((chip) => (
                  <span key={chip} style={{ fontSize: 11.5, padding: "4px 11px", borderRadius: 999, border: `1px solid ${C.border}`, color: C.navy, background: "#fff" }}>{chip}</span>
                ))}
              </div>
            </Card>

            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <Card title={t.cityT} subtitle={`Editable estimates for ${p.city || p.country} — cross-check on the portals above; a browser app can't stream live market feeds.`}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  <Field label={`Avg / ${p.areaUnit}`}><Num value={p.cityPriceM2} onChange={(v) => set("cityPriceM2", v)} prefix={a.sym} step={50} /></Field>
                  <Field label={`Avg rent / ${p.areaUnit}`}><Num value={p.cityRentM2} onChange={(v) => set("cityRentM2", v)} prefix={a.sym} step={0.5} /></Field>
                  <Field label="Vacancy"><Num value={p.cityVacancy} onChange={(v) => set("cityVacancy", v)} suffix="%" step={0.1} limit={LIM.pct} /></Field>
                  <Field label={`Growth ${YEAR - 1}→${YEAR}`}><Num value={p.cityGrowth} onChange={(v) => set("cityGrowth", v)} suffix="%" step={0.1} limit={{ min: -30, max: 60 }} /></Field>
                </div>
                <Stat l="This property vs city avg" v={a.priceM2 > 0 && p.cityPriceM2 > 0 ? `${a.priceM2 <= p.cityPriceM2 ? "▼" : "▲"} ${pct(Math.abs(a.priceM2 / clamp(p.cityPriceM2, LIM.money) - 1) * 100)} ${a.priceM2 <= p.cityPriceM2 ? "below" : "above"}` : "—"} />
                <Stat l="Market rent for this size" v={`${fmt(clamp(p.cityRentM2, LIM.money) * clamp(p.buildingArea, LIM.dim), a.cur)}${t.mo}`} />
              </Card>

              <Card title={t.demoT} subtitle="Editable — verify with the national statistics office (INSEE, Census Bureau, ONE, StatCan…).">
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  <Field label="Population"><Num value={p.demoPop} onChange={(v) => set("demoPop", v)} step={1000} /></Field>
                  <Field label="Median age"><Num value={p.demoMedianAge} onChange={(v) => set("demoMedianAge", v)} limit={{ min: 10, max: 80 }} /></Field>
                  <Field label="Median income /yr"><Num value={p.demoMedianIncome} onChange={(v) => set("demoMedianIncome", v)} prefix={a.sym} step={500} /></Field>
                  <Field label="Renters"><Num value={p.demoRenters} onChange={(v) => set("demoRenters", v)} suffix="%" limit={LIM.pct} /></Field>
                </div>
                <ResponsiveContainer width="100%" height={110}>
                  <PieChart>
                    <Pie data={[{ name: "Renters", value: clamp(p.demoRenters, LIM.pct) }, { name: "Owners", value: 100 - clamp(p.demoRenters, LIM.pct) }]}
                      dataKey="value" innerRadius={32} outerRadius={48} startAngle={90} endAngle={-270} stroke="none">
                      <Cell fill={C.sapphire} /><Cell fill={C.border} />
                    </Pie>
                    <Tooltip contentStyle={{ background: "#fff", border: `1px solid ${C.border}`, borderRadius: 8, fontSize: 12 }} formatter={(v, n2) => [`${v}%`, n2]} />
                  </PieChart>
                </ResponsiveContainer>
                <div style={{ textAlign: "center", fontSize: 11.5, color: C.sub, marginTop: -6 }}>
                  {clamp(p.demoRenters, LIM.pct)}% renters — {clamp(p.demoRenters, LIM.pct) >= 40 ? "strong tenant pool" : "owner-dominated; verify rental demand"}
                </div>
              </Card>
            </div>
          </div>

          {/* ---- 5 · itemized taxes & licenses ---- */}
          <Card title={t.taxT}
            subtitle={`${p.country} — named costs, validity periods and official sources. Rates are legislated figures as commonly published; laws change, so confirm on the linked source before closing.`}
            style={{ marginBottom: 18 }}>
            <div style={{ display: "grid", gap: 10 }}>
              {taxSheet.map((item) => (
                <div key={item.n} style={{ border: `1px solid ${C.border}`, borderRadius: 12, padding: "13px 16px", background: "#fff", display: "grid", gridTemplateColumns: "1fr auto", gap: 8 }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 13.5, color: C.navy }}>{item.n}</div>
                    <div style={{ fontSize: 12, color: C.sub, lineHeight: 1.55, marginTop: 3 }}>{item.d}</div>
                    <a href={item.u} target="_blank" rel="noopener noreferrer" style={{ fontSize: 11.5 }}>Source: {item.s} ↗</a>
                  </div>
                  <div style={{ textAlign: "end", minWidth: 150 }}>
                    <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 17, fontWeight: 700, color: C.sapphire }}>{item.c}</div>
                    <div style={{ fontSize: 10.5, color: item.v.toLowerCase().includes("annual") ? C.navy : C.teal, background: "#fff", border: `1px solid ${item.v.toLowerCase().includes("annual") ? C.borderD : C.teal}`, display: "inline-block", padding: "3px 9px", borderRadius: 999, marginTop: 5, fontWeight: 600 }}>
                      {item.v}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* ---- 6 · broker ---- */}
          <Card title={t.brokT}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 10 }}>
              <Field label="Name"><Txt value={p.brokerName} onChange={(v) => set("brokerName", v)} placeholder="María Peña — Century 21" /></Field>
              <Field label="Phone"><Txt value={p.brokerPhone} onChange={(v) => set("brokerPhone", sanitize(v, 30).replace(/[^\d+\-() ]/g, ""))} placeholder="+33 1 55 55 01 00" /></Field>
              <Field label="Email"><Txt value={p.brokerEmail} onChange={(v) => set("brokerEmail", v)} placeholder="name@agency.com" /></Field>
              <Field label="Website / listing"><Txt value={p.brokerUrl} onChange={(v) => set("brokerUrl", v)} placeholder="agency.com/listing" len={LIM.url} /></Field>
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {p.brokerPhone && <a href={`tel:${p.brokerPhone.replace(/[^\d+]/g, "")}`} style={{ textDecoration: "none" }}><Btn ghost>📞 {p.brokerPhone}</Btn></a>}
              {p.brokerEmail && <a href={`mailto:${sanitize(p.brokerEmail, 90)}`} style={{ textDecoration: "none" }}><Btn ghost>✉️ Email</Btn></a>}
              {p.brokerUrl && safeUrl(p.brokerUrl) && <a href={safeUrl(p.brokerUrl)} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}><Btn ghost>🔗 Listing</Btn></a>}
            </div>
            <div style={{ borderTop: `1px solid ${C.border}`, marginTop: 14, paddingTop: 12 }}>
              <Label>Suggested brokerages · {p.city || p.country}</Label>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 4 }}>
                {(BROKERS[p.country] || BROKERS.default).map(([n2, u2]) => (
                  <a key={n2} href={u2} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none", fontSize: 12.5, padding: "8px 14px", borderRadius: 999, border: `1px solid ${C.borderD}`, color: C.navy, background: "#fff", fontWeight: 600 }}>{n2} ↗</a>
                ))}
              </div>
              <div style={{ fontSize: 11, color: C.faint, marginTop: 8, lineHeight: 1.55 }}>
                Licensed firms active in {p.country} — reach agents through their official sites. Connect an MLS / broker API (⚙) for agent-level contacts, new-development data, builder profiles and construction progress per listing.
              </div>
            </div>
          </Card>
        </main>
      )}

      {/* ================= ANALYZE TAB ================= */}
      {tab === "analyze" && (
        <main style={{ maxWidth: 1180, margin: "0 auto", padding: "28px 24px 80px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 12, marginBottom: 18 }}>
            <div>
              <div style={{ fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", color: C.sub }}>
                {loc || p.country} · {t[p.type] || p.type}
              </div>
              <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 32, fontWeight: 600, margin: "2px 0 0", color: C.navy }}>
                {p.name || t.ana}
              </h1>
            </div>
            <div style={{ display: "flex", background: "#fff", borderRadius: 11, padding: 4, border: `1px solid ${C.border}` }}>
              {[["mortgage", t.withM], ["cash", t.cashP]].map(([k, l]) => (
                <button key={k} onClick={() => setMode(k)} style={tabBtn(mode === k)}>{l}</button>
              ))}
            </div>
          </div>

          <Card title={mode === "mortgage" ? t.finT : "Operating assumptions"}
            subtitle={mode === "mortgage"
              ? `Best-rate lenders for ${p.country} — indicative national rates adjusted per borrower profile; confirm the day's offer with the bank.`
              : "Cash purchase — no lender, rate or amortization. Only the property's operating assumptions apply."}
            style={{ marginBottom: 16 }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 12 }}>
              {mode === "mortgage" && (<>
                <Field label="Lender">
                  <Sel value={p.bank} onChange={setBank}
                    options={[...[...m.banks].sort((x, y) => x.r - y.r).map((b) => ({ value: b.n, label: b.r ? `${b.n} — ~${b.r}%` : b.n })), { value: "Other", label: "Other…" }]} />
                </Field>
                <Field label="Rate"><Num value={p.rate} onChange={(v) => set("rate", v)} suffix="%" step={0.05} limit={LIM.rate} /></Field>
                <Field label="Down payment"><Num value={p.downPct} onChange={(v) => set("downPct", v)} suffix="%" limit={LIM.pct} /></Field>
                <Field label="Amortization"><Num value={p.amortYears} onChange={(v) => set("amortYears", v)} suffix="yr" limit={LIM.years} /></Field>
                <Field label="Term"><Num value={p.termYears} onChange={(v) => set("termYears", v)} suffix="yr" limit={LIM.years} /></Field>
              </>)}
              <Field label="Vacancy"><Num value={p.vacancyPct} onChange={(v) => set("vacancyPct", v)} suffix="%" step={0.5} limit={LIM.pct} /></Field>
              <Field label="Property tax /yr"><Num value={p.propertyTaxYr} onChange={(v) => set("propertyTaxYr", v)} prefix={a.sym} step={100} /></Field>
              <Field label="Insurance /yr"><Num value={p.insuranceYr} onChange={(v) => set("insuranceYr", v)} prefix={a.sym} step={50} /></Field>
              <Field label="Maintenance"><Num value={p.maintenancePct} onChange={(v) => set("maintenancePct", v)} suffix="% rent" step={0.5} limit={LIM.pct} /></Field>
              <Field label="Management"><Num value={p.mgmtPct} onChange={(v) => set("mgmtPct", v)} suffix="% rent" step={0.5} limit={LIM.pct} /></Field>
              <Field label="Appreciation /yr"><Num value={p.appreciationPct} onChange={(v) => set("appreciationPct", v)} suffix="%" step={0.5} limit={{ min: -20, max: 30 }} /></Field>
            </div>
          </Card>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12, marginBottom: 12 }}>
            <KPI big label={t.kCash} value={fmt(mode === "mortgage" ? a.cashNeeded : a.totalProjectCost, a.cur)}
              sub={mode === "mortgage" ? `${clamp(p.downPct, LIM.pct)}% = ${fmt(a.down, a.cur)} + closing ${fmt(a.closing, a.cur)}` : "Price + all closing costs"} />
            {mode === "mortgage" && <KPI big label={t.kPay} value={fmt(a.pmt, a.cur)}
              sub={`${p.bank} · ${clamp(p.rate, LIM.rate)}% · stress +2%: ${fmt(a.pmtStress, a.cur)}`} />}
            <KPI big label={t.kCF} value={fmt(cfNow, a.cur)} tone={cfNow >= 0 ? "good" : "bad"}
              sub={`${fmt(a.effRent, a.cur)} − ${fmt(a.opexMo, a.cur)}${mode === "mortgage" ? ` − ${fmt(a.pmt, a.cur)}` : ""}`} />
            {mode === "mortgage"
              ? <KPI big label={`${t.kBal} (${a.termYr} yr)`} value={fmt(a.balanceAtTerm, a.cur)} sub={`Equity est. ${fmt(a.equityAtTerm, a.cur)}`} />
              : <KPI big label={`Est. value at ${a.termYr} yr`} value={fmt(a.valueAtTerm, a.cur)} sub={`Owned outright — equity ${fmt(a.equityAtTerm, a.cur)}`} />}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 12, marginBottom: 18 }}>
            <KPI label="Cap rate" value={pct(a.capRate)} tone={a.capRate >= 5 ? "good" : undefined} sub="NOI ÷ total cost" />
            <KPI label="Cash-on-cash" value={pct(mode === "mortgage" ? a.cocMortgage : a.cocCash)} tone={(mode === "mortgage" ? a.cocMortgage : a.cocCash) >= 6 ? "good" : undefined} sub="Cash flow ÷ cash invested" />
            <KPI label="Break-even rent" value={fmt(breakEvenNow, a.cur)} sub={mode === "mortgage" ? "Covers expenses + payment" : "Covers operating expenses"} />
            {mode === "mortgage" && <KPI label="DSCR" value={isFinite(a.dscr) ? a.dscr.toFixed(2) : "—"} tone={a.dscr >= 1.2 ? "good" : a.dscr < 1 ? "bad" : undefined} sub="Banks want ≥ 1.20" />}
            <KPI label="GRM" value={isFinite(a.grm) ? a.grm.toFixed(1) : "—"} sub="Years of gross rent" />
          </div>

          <Card title={mode === "mortgage" ? "Loan balance & equity over time" : "Property value & equity over time"} style={{ marginBottom: 16 }}
            right={mode === "mortgage" ? <div style={{ textAlign: "end", fontSize: 11.5, color: C.sub }}>Interest over {clamp(p.amortYears, LIM.years)} yrs<div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 19, color: C.navy }}>{fmt(a.totalInterest, a.cur)}</div></div> : undefined}>
            <ResponsiveContainer width="100%" height={290}>
              <ComposedChart data={a.schedule} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="balG" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={C.sapphire} stopOpacity={0.22} />
                    <stop offset="100%" stopColor={C.sapphire} stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke={C.border} vertical={false} />
                <XAxis dataKey="year" tick={{ fill: C.faint, fontSize: 11 }} stroke={C.border} />
                <YAxis tick={{ fill: C.faint, fontSize: 11 }} stroke={C.border}
                  tickFormatter={(v) => (v >= 1e6 ? `${(v / 1e6).toFixed(1)}M` : `${Math.round(v / 1000)}k`)} />
                <Tooltip contentStyle={{ background: "#fff", border: `1px solid ${C.border}`, borderRadius: 10, fontSize: 12.5 }}
                  labelFormatter={(y) => `Year ${y}`} formatter={(v, name) => [fmt(v, a.cur), name]} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                {mode === "mortgage" && <Area type="monotone" dataKey="balance" name="Loan balance" stroke={C.sapphire} strokeWidth={2} fill="url(#balG)" />}
                <Line type="monotone" dataKey="value" name="Property value (proj.)" stroke={C.navy} strokeWidth={1.5} dot={false} strokeDasharray="5 4" />
                <Line type="monotone" dataKey="equity" name="Equity" stroke={C.green} strokeWidth={1.5} dot={false} />
                <ReferenceLine x={a.termYr} stroke={C.sapphire} strokeDasharray="3 3"
                  label={{ value: mode === "mortgage" ? `${t.kBal}: ${fmt(a.balanceAtTerm, a.cur)}` : `${a.termYr} yr — ${fmt(a.valueAtTerm, a.cur)}`, fill: C.sapphire, fontSize: 11, position: "top" }} />
              </ComposedChart>
            </ResponsiveContainer>
          </Card>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 14 }}>
            {(mode === "mortgage"
              ? [{ tt2: t.withM, pay: a.pmt, cf: a.cashFlowMortgage, cash: a.cashNeeded },
                 { tt2: t.cashP, pay: 0, cf: a.cashFlowCash, cash: a.totalProjectCost }]
              : [{ tt2: t.cashP, pay: 0, cf: a.cashFlowCash, cash: a.totalProjectCost }]
            ).map((s) => (
              <Card key={s.tt2} title={s.tt2}>
                <Stat l={`Rent (eff.) ${t.mo}`} v={fmt(a.effRent, a.cur)} />
                <Stat l={`Expenses ${t.mo}`} v={`− ${fmt(a.opexMo, a.cur)}`} />
                <Stat l={`${t.kPay}`} v={s.pay ? `− ${fmt(s.pay, a.cur)}` : "—"} />
                <div style={{ display: "flex", justifyContent: "space-between", padding: "12px 0 2px", fontSize: 15, fontWeight: 600 }}>
                  <span>{t.kCF}</span>
                  <span style={{ color: s.cf >= 0 ? C.green : C.red }}>{fmt(s.cf, a.cur)}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: C.sub }}>
                  <span>{t.kCash}</span><span>{fmt(s.cash, a.cur)}</span>
                </div>
              </Card>
            ))}
          </div>
          <Card title="AI investment intelligence"
            subtitle="Modular scoring engine — deterministic metrics computed locally; connect MLS & market-data APIs (⚙) to enrich the signals."
            style={{ marginTop: 16 }}
            right={
              <div style={{ textAlign: "end" }}>
                <div style={{ fontSize: 11, color: "#2E4360", fontWeight: 700, letterSpacing: "0.09em", textTransform: "uppercase" }}>Investment score</div>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 40, fontWeight: 700, lineHeight: 1, color: iq.score >= 68 ? C.teal : iq.score >= 44 ? C.amber : C.red }}>
                  {iq.score}<span style={{ fontSize: 16, color: C.faint }}> /100 · {iq.grade}</span>
                </div>
              </div>
            }>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 10 }}>
              {iq.comp.map((c) => (
                <div key={c.k} style={{ border: `1px solid ${C.border}`, borderRadius: 12, padding: "10px 12px", background: "#fff" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5 }}>
                    <span style={{ fontWeight: 700, color: C.navy }}>{c.k}</span><span style={{ color: C.sub }}>{c.raw}</span>
                  </div>
                  <div style={{ height: 5, borderRadius: 3, background: C.surface, marginTop: 7 }}>
                    <div style={{ width: `${c.score}%`, height: 5, borderRadius: 3, background: c.score >= 65 ? C.teal : c.score >= 45 ? C.amber : C.red }} />
                  </div>
                  <div style={{ fontSize: 10.5, color: C.faint, marginTop: 5 }}>{c.note}</div>
                </div>
              ))}
            </div>
            {iq.risks.length > 0 && (
              <div style={{ marginTop: 12, background: C.redSoft, borderRadius: 12, padding: "10px 14px" }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: C.red, marginBottom: 4 }}>Risk assessment</div>
                {iq.risks.map((r) => <div key={r} style={{ fontSize: 12, color: "#7A2A24", lineHeight: 1.6 }}>• {r}</div>)}
              </div>
            )}
            <NarrativeButton p={p} a={a} iq={iq} lang={LANGS.find(([c2]) => c2 === lang)?.[1] || "English"} />
          </Card>

          <div style={{ marginTop: 16, display: "flex", gap: 10 }}>
            <Btn onClick={saveProject} disabled={saved.length >= 12}>{t.save}</Btn>
            <Btn ghost onClick={() => setTab("calc")}>{t.calc}</Btn>
          </div>
        </main>
      )}

      {/* ================= CALCULATORS TAB ================= */}
      {tab === "calc" && (
        <main style={{ maxWidth: 1180, margin: "0 auto", padding: "28px 24px 80px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, marginBottom: 20 }}>
            <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 32, fontWeight: 600, color: C.navy, margin: 0 }}>{t.calc}</h1>
            <div style={{ display: "flex", background: "#fff", borderRadius: 11, padding: 4, border: `1px solid ${C.border}` }}>
              {[["mortgage", t.withM], ["cash", t.cashP]].map(([k, l]) => (
                <button key={k} onClick={() => setMode(k)} style={tabBtn(mode === k)}>{l}</button>
              ))}
            </div>
          </div>
          {mode === "cash" && (
            <div style={{ fontSize: 12.5, color: "#44586F", marginBottom: 16 }}>
              Cash purchase mode — mortgage and borrowing-capacity tools are hidden. Switch to "{t.withM}" to bring them back.
            </div>
          )}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 18 }}>
            {mode === "mortgage" && <Card accent title={`1 · ${t.c1}`}>
              <Field label={t.countryL}><Sel value={mc.country} onChange={(v) => setMc({ ...mc, country: v })} options={Object.keys(MARKETS)} /></Field>
              <Field label={t.amount}><Num value={mc.amount} onChange={(v) => setMc({ ...mc, amount: v })} prefix={MARKETS[mc.country].sym} step={1000} /></Field>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                <Field label="Rate"><Num value={mc.rate} onChange={(v) => setMc({ ...mc, rate: v })} suffix="%" step={0.05} limit={LIM.rate} /></Field>
                <Field label="Years"><Num value={mc.years} onChange={(v) => setMc({ ...mc, years: v })} suffix="yr" limit={LIM.years} /></Field>
              </div>
              <div style={{ borderTop: `1px solid ${C.border}`, marginTop: 6, paddingTop: 14 }}>
                <Label>{t.kPay}</Label>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 36, color: C.sapphire, fontWeight: 700 }}>{fmt(mcPmt, mcCur)}</div>
                <Stat l="Bi-weekly" v={fmt(mcPmt * 12 / 26, mcCur)} />
                <Stat l={t.total} v={fmt(mcTotal, mcCur)} />
                <Stat l="Interest" v={fmt(mcTotal - clamp(mc.amount, LIM.money), mcCur)} />
              </div>
            </Card>}

            <Card accent title={mode === "mortgage" ? `2 · ${t.c2}` : t.c2}>
              <Field label={t.countryL}>
                <Sel value={tc.country} onChange={(v) => { const mm = MARKETS[v]; setTc({ ...tc, country: v, tt: mm.tt, notaryPct: mm.notaryPct }); }} options={Object.keys(MARKETS)} />
              </Field>
              <Field label="Price"><Num value={tc.price} onChange={(v) => setTc({ ...tc, price: v })} prefix={MARKETS[tc.country].sym} step={1000} /></Field>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                <Field label="Transfer tax"><Num value={tc.tt} onChange={(v) => setTc({ ...tc, tt: v })} suffix="%" step={0.1} limit={LIM.pct} /></Field>
                <Field label="Notary"><Num value={tc.notaryPct} onChange={(v) => setTc({ ...tc, notaryPct: v })} suffix="%" step={0.1} limit={LIM.pct} /></Field>
                <Field label="Legal"><Num value={tc.legal} onChange={(v) => setTc({ ...tc, legal: v })} prefix={MARKETS[tc.country].sym} step={100} /></Field>
                <Field label="Inspection"><Num value={tc.inspection} onChange={(v) => setTc({ ...tc, inspection: v })} prefix={MARKETS[tc.country].sym} step={50} /></Field>
              </div>
              <Field label="Licenses & permits"><Num value={tc.licenses} onChange={(v) => setTc({ ...tc, licenses: v })} prefix={MARKETS[tc.country].sym} step={50} /></Field>
              <div style={{ borderTop: `1px solid ${C.border}`, paddingTop: 14 }}>
                <Stat l="Transfer tax" v={fmt(tcTT, tcCur)} />
                <Stat l="Notary" v={fmt(tcNot, tcCur)} />
                <Stat l="Legal + inspection + licenses" v={fmt(clamp(tc.legal, LIM.money) + clamp(tc.inspection, LIM.money) + clamp(tc.licenses, LIM.money), tcCur)} />
                <div style={{ display: "flex", justifyContent: "space-between", paddingTop: 10, alignItems: "baseline" }}>
                  <span style={{ fontSize: 13, color: C.sub }}>{t.total}</span>
                  <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 26, color: C.sapphire, fontWeight: 700 }}>{fmt(tcTotal, tcCur)}</span>
                </div>
                <div style={{ fontSize: 11.5, color: C.faint }}>= {pct(tcPrice > 0 ? (tcTotal / tcPrice) * 100 : 0)}</div>
              </div>
            </Card>

            {mode === "mortgage" && <Card accent title={`3 · ${t.c3}`} subtitle="39% GDS / 44% TDS lending rules (US ≈ 28/36; EU ≈ 35% debt-to-income).">
              <Field label={t.countryL}><Sel value={bc.country} onChange={(v) => setBc({ ...bc, country: v })} options={Object.keys(MARKETS)} /></Field>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                <Field label="Gross income /yr"><Num value={bc.income} onChange={(v) => setBc({ ...bc, income: v })} prefix={MARKETS[bc.country].sym} step={1000} /></Field>
                <Field label={`Debts ${t.mo}`}><Num value={bc.debtsMo} onChange={(v) => setBc({ ...bc, debtsMo: v })} prefix={MARKETS[bc.country].sym} step={25} /></Field>
                <Field label="Down payment"><Num value={bc.down} onChange={(v) => setBc({ ...bc, down: v })} prefix={MARKETS[bc.country].sym} step={1000} /></Field>
                <Field label="Qualifying rate"><Num value={bc.rate} onChange={(v) => setBc({ ...bc, rate: v })} suffix="%" step={0.05} limit={LIM.rate} /></Field>
                <Field label="Amortization"><Num value={bc.years} onChange={(v) => setBc({ ...bc, years: v })} suffix="yr" limit={LIM.years} /></Field>
                <Field label="Property tax /yr"><Num value={bc.taxYr} onChange={(v) => setBc({ ...bc, taxYr: v })} prefix={MARKETS[bc.country].sym} step={100} /></Field>
              </div>
              <div style={{ borderTop: `1px solid ${C.border}`, paddingTop: 14 }}>
                <Label>Max purchase price</Label>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 36, color: C.sapphire, fontWeight: 700 }}>{fmt(maxPrice, bcCur)}</div>
                <Stat l="Max loan" v={fmt(maxLoan, bcCur)} />
                <Stat l={`Max housing payment ${t.mo}`} v={fmt(maxPmt, bcCur)} />
                <Stat l="Binding rule" v={gdsRoom < tdsRoom ? "GDS 39%" : "TDS 44%"} />
              </div>
            </Card>}
          </div>
        </main>
      )}

      {/* ================= COMPARE TAB ================= */}
      {tab === "compare" && (
        <main style={{ maxWidth: 1180, margin: "0 auto", padding: "28px 24px 80px" }}>
          {saved.length === 0 ? (
            <div style={{ textAlign: "center", padding: "90px 20px" }}>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 30, color: C.navy, marginBottom: 8 }}>{t.noCmp}</div>
              <Btn onClick={() => setTab("property")}>{t.startP}</Btn>
            </div>
          ) : (
            <>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: 10, marginBottom: 16 }}>
                <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 32, fontWeight: 600, margin: 0, color: C.navy }}>{t.cmpT}</h1>
                <div style={{ fontSize: 12, color: C.sub }}>◆ {t.verdict}</div>
              </div>
              <div style={{ overflowX: "auto", borderRadius: 16, border: `1px solid ${C.border}`, background: "#fff" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, minWidth: 640 }}>
                  <thead>
                    <tr>
                      <th style={{ textAlign: "start", padding: "14px 18px", color: C.sub, fontSize: 10.5, textTransform: "uppercase", letterSpacing: "0.12em" }}>Metric</th>
                      {comparisons.map((c, i) => (
                        <th key={c.p.id} style={{ textAlign: "end", padding: "14px 18px", borderInlineStart: `1px solid ${C.border}`, background: i === winner ? C.soft : "transparent" }}>
                          <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 17, color: i === winner ? C.sapphire : C.navy }}>
                            {i === winner ? "◆ " : ""}{c.p.name}
                          </div>
                          <div style={{ fontSize: 11, color: C.sub, fontWeight: 400 }}>{c.p.city}, {c.p.country}</div>
                          <button onClick={() => setSaved((s) => s.filter((x) => x.id !== c.p.id))}
                            style={{ marginTop: 6, fontSize: 10.5, background: "none", border: `1px solid ${C.border}`, color: C.sub, borderRadius: 6, padding: "2px 9px", cursor: "pointer", fontFamily: "inherit" }}>
                            {t.remove}
                          </button>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      [t.total, (c) => fmt(c.a.totalProjectCost, c.a.cur), null],
                      [t.kCash, (c) => fmt(c.a.cashNeeded, c.a.cur), bCash],
                      ["Lender · rate", (c) => `${c.p.bank} · ${clamp(c.p.rate, LIM.rate)}%`, null],
                      [t.kPay, (c) => fmt(c.a.pmt, c.a.cur), null],
                      [`${t.kCF} (${t.withM})`, (c) => fmt(c.a.cashFlowMortgage, c.a.cur), bCF, (c) => c.a.cashFlowMortgage < 0],
                      ["Cap rate", (c) => pct(c.a.capRate), bCap],
                      ["Cash-on-cash", (c) => pct(c.a.cocMortgage), bCoC],
                      ["DSCR", (c) => (isFinite(c.a.dscr) ? c.a.dscr.toFixed(2) : "—"), null, (c) => c.a.dscr < 1],
                      [t.kBal, (c) => fmt(c.a.balanceAtTerm, c.a.cur), null],
                      ["Equity at term", (c) => fmt(c.a.equityAtTerm, c.a.cur), bEq],
                      ["Break-even rent", (c) => fmt(c.a.breakEvenRent, c.a.cur), null],
                    ].map(([label, get, bestIdx, isBad]) => (
                      <tr key={label} style={{ borderTop: `1px solid ${C.border}` }}>
                        <td style={{ padding: "11px 18px", color: C.sub }}>{label}</td>
                        {comparisons.map((c, i) => (
                          <td key={c.p.id} style={{
                            padding: "11px 18px", textAlign: "end", fontVariantNumeric: "tabular-nums",
                            borderInlineStart: `1px solid ${C.border}`,
                            background: i === winner ? C.soft : "transparent",
                            color: isBad && isBad(c) ? C.red : bestIdx === i ? C.green : C.ink,
                            fontWeight: bestIdx === i ? 600 : 400,
                          }}>{bestIdx === i ? "◆ " : ""}{get(c)}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {comparisons.length > 1 && (
                <Card title={`${t.kCF} — ${t.withM}`} style={{ marginTop: 18 }} subtitle="Currencies differ across countries — compare within one currency, or convert with ⇄.">
                  <ResponsiveContainer width="100%" height={210}>
                    <BarChart data={comparisons.map((c) => ({ name: c.p.name, cf: Math.round(c.a.cashFlowMortgage) }))}>
                      <CartesianGrid stroke={C.border} vertical={false} />
                      <XAxis dataKey="name" tick={{ fill: C.faint, fontSize: 11 }} stroke={C.border} />
                      <YAxis tick={{ fill: C.faint, fontSize: 11 }} stroke={C.border} />
                      <Tooltip contentStyle={{ background: "#fff", border: `1px solid ${C.border}`, borderRadius: 10, fontSize: 12.5 }} />
                      <ReferenceLine y={0} stroke={C.borderD} />
                      <Bar dataKey="cf" radius={[6, 6, 0, 0]}>
                        {comparisons.map((c, i) => <Cell key={i} fill={c.a.cashFlowMortgage >= 0 ? C.green : C.red} />)}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </Card>
              )}
              <div style={{ marginTop: 18 }}>
                <Btn ghost onClick={() => setTab("property")}>+ {t.addA}</Btn>
              </div>
            </>
          )}
        </main>
      )}

      <footer style={{
        padding: "18px 26px", borderTop: `1px solid ${C.border}`, background: "rgba(255,255,255,0.9)",
        fontSize: 11, color: C.faint, lineHeight: 1.6, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10,
      }}>
        <span>ML INVESTMENTS — decision support, not financial, legal or tax advice. Tax rates and licence rules are legislated figures with linked official sources; bank rates, FX, market stats and sample listings are editable estimates. Laws and rates change — verify on the linked sources, portals and with local counsel before committing. Maps, Street View, place details and photos are served through official Google Maps Platform APIs with attribution; listings/developer data flows through licensed APIs only — nothing is scraped.</span>
        <span>🔒 Everything stays on your device.</span>
      </footer>

      <ChatWidget t={t} lang={LANGS.find(([c2]) => c2 === lang)?.[1] || "English"}
        ctx={`${p.city}, ${p.country} — ${t[p.type] || p.type}, price ${fmt(a.basePrice, a.cur)}, rate ${p.rate}%`} />
    </div>
  );
}
