"use client";

import React, { useEffect, useState } from "react";
import Script from "next/script";
import { usePathname, useRouter } from "next/navigation";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: unknown;
    ZPayments?: any;
  }
}

interface SeatFormState {
  name: string;
  email: string;
  phone: string;
}

const META_PIXEL_ID = "1133832640352831";

/* Update these for each new webinar. */
const EVENT = {
  start: "2027-01-03T11:00:00+05:30",
  dateFull: "3 January 2027",
  dateLong: "Sunday, 3 January",
  dateShort: "Sun, 3 Jan",
  time: "11:00 AM IST",
  timeShort: "11:00 AM",
  language: "English and Hindi.",
};

/* Set to false to show "Registrations Closed" in the booking modal. */
const REGISTRATIONS_OPEN: boolean = true;

const WHATSAPP_URL = `https://wa.me/918452808533?text=${encodeURIComponent(
  "Hi, I have a question about the stock chart webinar.",
)}`;

const PAGE_CSS = String.raw`
/* mobile first */
.rp{--gold:#927F1D;--gold2:#DBBE2C;--ink:#151515;--body:#334155;--muted:#64748b;--indigo:#080128;--cream:#FDFCF5;--soft:#F9FAFB;--line:#e7e3cf;--green:#1f7a57;
  font-family:Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:var(--body);background:#fff;font-size:16px;line-height:1.55;-webkit-font-smoothing:antialiased;-webkit-text-size-adjust:100%;overflow-x:hidden}
.rp *{box-sizing:border-box;margin:0;padding:0}
.rp img{max-width:100%;display:block}
.rp a{color:inherit;text-decoration:none;-webkit-tap-highlight-color:transparent}
.rp .w{max-width:1140px;margin:0 auto;padding:0 18px}
.rp section{padding:52px 0}
.rp h1,.rp h2,.rp h3{color:var(--ink);font-weight:600;line-height:1.15;letter-spacing:-.02em}
.rp h2{font-size:28px;font-weight:700}
.rp h1{font-weight:800;letter-spacing:-.03em}
.rp h1 em,.rp h2 em{font-style:normal;color:var(--gold)}
.rp .eyebrow{display:block;color:var(--gold);font-size:13px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;margin-bottom:10px}
.rp .c{text-align:center}
.rp .lead{max-width:640px;margin:12px auto 0;color:var(--muted)}
.rp .btn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:56px;background:var(--gold);color:#fff;font-weight:700;font-size:18px;padding:14px 22px;border-radius:12px;box-shadow:0 10px 24px rgba(146,127,29,.35);text-align:center;cursor:pointer;transition:transform .15s,background .15s}
.rp .btn:active{transform:scale(.98)}
.rp .micro{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 14px;margin-top:10px;font-size:13px;color:var(--muted)}
.rp .micro span::before{content:"\2713\00a0";color:var(--green);font-weight:800}

/* header */
.rp .strip{display:block;overflow:hidden;background:var(--indigo);color:#fff;font-size:13px;font-weight:600;letter-spacing:.01em;padding:9px 0;text-decoration:none;white-space:nowrap}
.rp .strip b{color:var(--gold2)}
.rp .mq{display:flex;width:max-content;animation:rpMarq 32s linear infinite}
.rp .strip:hover .mq{animation-play-state:paused}
.rp .mq-g{display:flex}
.rp .mq-i{display:inline-flex;align-items:center;padding:0 18px}
.rp .mq-i::after{content:"";width:5px;height:5px;border-radius:50%;background:var(--gold2);opacity:.6;margin-left:36px;margin-right:-18px}
.rp .mq-i .dot{width:7px;height:7px;border-radius:50%;background:#e11d48;margin-right:8px;animation:rpPulse 1.6s infinite}
@keyframes rpMarq{to{transform:translateX(-50%)}}
@media (prefers-reduced-motion:reduce){.rp .mq{animation:none}}
@media (min-width:901px){.rp .strip{font-size:14px;font-weight:500;padding:10px 0}.rp .mq{animation-duration:42s}}
@media (max-width:900px){.rp .hero .pill{display:none}.rp .hero{padding-top:16px}}
.rp .nav{background:#fff;border-bottom:1px solid #eee}
.rp .nav .w{display:flex;align-items:center;justify-content:space-between;height:54px}
.rp .brand{display:flex;align-items:center;gap:10px;font-size:12px;color:var(--muted);line-height:1.2}
.rp .brand img{height:36px;width:auto}
.rp .brand b{display:block;color:var(--ink);font-size:14px}
.rp .nav .live{font-size:12px;font-weight:700;color:#e11d48;display:flex;align-items:center;gap:6px}
.rp .nav .live i,.rp .pill i{width:8px;height:8px;border-radius:50%;background:#e11d48;box-shadow:0 0 0 4px rgba(225,29,72,.18);animation:rpPulse 1.6s infinite}
.rp .nav .btn{display:none}
@keyframes rpPulse{50%{box-shadow:0 0 0 7px rgba(225,29,72,.04)}}

/* hero */
.rp .hero{background:var(--cream);padding:18px 0 26px}
.rp .nav{display:none}
.rp .pill{display:inline-flex;align-items:center;gap:7px;background:#fff;border:1px solid var(--line);border-radius:999px;padding:6px 12px;font-size:12.5px;font-weight:700;color:#e11d48;letter-spacing:.02em;margin:0 0 12px}
.rp .hero h1{font-size:33px;line-height:1.1;margin:0 0 12px}
.rp .mini{display:flex;align-items:center;gap:12px;background:#fff;border:1px solid var(--line);border-radius:16px;padding:10px 12px;margin-bottom:12px}
.rp .mini img{width:58px;height:58px;border-radius:50%;object-fit:cover;object-position:top;background:var(--indigo);flex:none}
.rp .mini b{display:block;color:var(--ink);font-size:15px}
.rp .mini span{display:block;font-size:12.5px;color:var(--body);line-height:1.35}
.rp .mini .st{color:#f5a524;font-size:12.5px;letter-spacing:1px}
.rp .mini .st em{font-style:normal;color:var(--muted);letter-spacing:0}
.rp .hero .sub{font-size:15.5px;margin-bottom:12px}
.rp .hero .sub b{color:var(--ink)}
.rp .facts{display:grid;grid-template-columns:1.25fr 1fr 1fr;gap:6px;margin-bottom:12px}
.rp .facts div{background:#fff;border:1px solid var(--line);border-radius:10px;padding:7px 8px;text-align:center}
.rp .facts small{display:block;font-size:10.5px;color:var(--muted);text-transform:uppercase;letter-spacing:.05em}
.rp .facts b{color:var(--ink);font-size:13.5px;white-space:nowrap}
.rp .facts .p b{color:var(--gold);font-size:16px}
.rp .photo{display:none}

/* logos */
.rp .logos{padding:22px 0;border-bottom:1px solid #eee}
.rp .logos p{text-align:center;font-size:11.5px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}
.rp .logos .row{display:grid;grid-template-columns:1fr 1fr;align-items:center;justify-items:center;gap:22px 20px;margin:18px auto 0;max-width:420px}
.rp .logos img{height:58px;width:auto;max-width:100%;object-fit:contain}
.rp .logos .sqr{height:70px}
.rp .logos .wide{grid-column:1/-1;width:92%;height:auto;max-height:52px}
.rp .mini{flex-wrap:wrap}
.rp .mini>div:not(.orgs){flex:1;min-width:0}
.rp .mini .orgs{width:100%;display:grid;grid-template-columns:1fr 1fr;align-items:center;justify-items:center;gap:12px;padding-top:12px;border-top:1px solid #f0ecdc}
.rp .mini .orgs>*{height:46px;display:flex;align-items:center;justify-content:center}
.rp .mini .orgs img.o-boi{height:36px}
.rp .mini .orgs img.o-bse{height:46px}
.rp .mini .orgs img.o-dnb{height:auto;width:100%;max-width:170px}
.rp .mini .orgs .ab{background:var(--indigo);border-radius:9px;padding:0 14px;height:40px}
.rp .mini .orgs .ab img{height:20px}
.rp .mini .orgs img{max-width:100%;width:auto;border-radius:0;background:none;object-fit:contain;flex:none}
.rp .career{display:flex;flex-wrap:wrap;align-items:center;gap:14px;margin-top:18px}
.rp .career small{width:100%;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:#9d98bd}
.rp .career .tile{background:#fff;border-radius:10px;padding:6px 10px;display:flex;align-items:center}
.rp .career .tile img{height:40px;width:auto}
.rp .career .abans{height:30px;width:auto}
.rp .pay{margin-top:14px;text-align:center}
.rp .pay .pl{display:inline-flex;align-items:center;gap:5px;font-size:12px;font-weight:600;color:var(--muted);letter-spacing:.02em}
.rp .pay .pl svg{width:13px;height:13px;fill:var(--green)}
.rp .pay .plogos{display:flex;justify-content:center;align-items:center;flex-wrap:wrap;gap:8px 12px;margin-top:8px}
.rp .pay .plogos img{height:15px;width:auto}
.rp .final .pay .plogos{background:#fff;border-radius:12px;padding:10px 14px;display:inline-flex}
.rp .final .pay .pl{color:#c9c6dc;display:flex;justify-content:center;margin-bottom:2px}
.rp .price .pay{margin-top:12px}
.rp .pay .plogos{flex-wrap:nowrap}
@media (max-width:420px){.rp .pay .plogos{gap:9px}.rp .pay .plogos img{height:14px}.rp .price .pay .plogos img,.rp .final .pay .plogos img{height:12px}.rp .final .pay .plogos{padding:9px 10px}}
@media (min-width:901px){.rp .pay{text-align:left}.rp .pay .plogos{justify-content:flex-start;gap:10px 18px}.rp .pay .plogos img{height:20px}.rp .final .pay,.rp .price .pay{text-align:center}.rp .price .pay .plogos{justify-content:center}.rp .price .pay .plogos img{height:17px}}

/* cards */
.rp .grid{display:grid;gap:12px;margin-top:26px}
.rp .card{background:var(--soft);border:1px solid var(--line);border-radius:20px;padding:20px}
.rp .card h3{font-size:18px;margin-bottom:6px}
.rp .card p{font-size:15px;color:var(--muted)}
/* horizontal scroll on mobile */
.rp .swipe{display:grid;grid-auto-flow:column;grid-auto-columns:84%;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;margin:26px -18px 0;padding:0 18px 10px;scrollbar-width:none}
.rp .swipe::-webkit-scrollbar{display:none}
.rp .swipe>*{scroll-snap-align:center}
.rp .hint{font-size:12px;color:var(--muted);text-align:center;margin-top:4px}
.rp .pain .card{background:#fff;text-align:left}
.rp .pain .q{font-size:17px;color:var(--ink);font-weight:600;margin-bottom:6px}
.rp .turn{max-width:760px;margin:22px auto 0;text-align:center;font-size:17px;color:var(--ink)}
.rp .turn b{color:var(--gold)}
.rp .out{background:var(--cream)}
.rp .out .card{background:#fff;text-align:left;display:flex;gap:14px;align-items:flex-start;padding:16px 16px 16px 14px}
.rp .out .num{width:auto;height:auto;border-radius:0;background:none;color:var(--gold);font-size:26px;font-weight:800;line-height:1;letter-spacing:-.02em;min-width:36px;display:block}
.rp .out .card h3{font-size:17px;margin:0 0 4px}
.rp .out .card p{color:var(--body);font-size:14.5px;line-height:1.5;margin:0}
.rp .out .olead{max-width:620px;margin:10px auto 0;color:var(--body);font-size:16px}
.rp .out .otease{margin:20px 0 4px;color:var(--body);font-size:15px}
.rp .out .otease b{color:var(--ink)}
.rp .out .grid{gap:10px}
@media (min-width:901px){.rp .out .grid{grid-template-columns:repeat(3,1fr);gap:18px}.rp .out .card{padding:24px 22px;flex-direction:column;gap:10px}.rp .out .num{font-size:32px}.rp .out .card h3{font-size:19px}.rp .out .card p{font-size:15.5px}.rp .out .olead{font-size:18px}}
.rp .out .num{flex:none;width:38px;height:38px;border-radius:50%;background:var(--gold);color:#fff;display:grid;place-items:center;font-size:14px;font-weight:700}
.rp .inline-cta{margin-top:24px}

/* mentor */
.rp .dark{background:var(--indigo);color:#c9c6dc}
.rp .dark h2,.rp .dark h3{color:#fff}
.rp .mentor .pic{border-radius:24px;overflow:hidden;background:linear-gradient(180deg,#1a0f55,#080128);max-width:320px;margin:0 auto 24px}
.rp .mentor .pic img{width:100%;aspect-ratio:4/5;object-fit:cover;object-position:top}
.rp .mentor .role{color:var(--gold2);font-weight:600;margin:4px 0 14px;font-size:15px}
.rp .stats{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin:18px 0}
.rp .stats div{border:1px solid rgba(219,190,44,.3);border-radius:14px;padding:12px 6px;text-align:center}
.rp .stats b{display:block;color:#fff;font-size:22px;font-weight:700}
.rp .stats span{font-size:12px}
.rp .tl{list-style:none}
.rp .tl li{position:relative;padding-left:22px;margin-bottom:10px;font-size:15px}
.rp .tl li::before{content:"";position:absolute;left:0;top:8px;width:9px;height:9px;border-radius:50%;background:var(--gold2)}
.rp .tl b{color:#fff}
.rp .slides-h{color:#fff;font-weight:600;margin-top:40px;text-align:center;font-size:15px}
.rp .slides figure{background:#fff;border-radius:14px;overflow:hidden}
.rp .slides img{aspect-ratio:4/3;object-fit:cover;width:100%}
.rp .slides figcaption{font-size:12px;color:var(--muted);padding:8px 10px}

/* reviews */
.rp .score{display:inline-flex;align-items:center;gap:8px;margin-top:12px;background:#fff;border:1px solid var(--line);border-radius:999px;padding:7px 16px;font-weight:600;color:var(--ink);font-size:15px}
.rp .st{color:#f5a524;letter-spacing:2px}
.rp .rev{background:#fff;text-align:left}
.rp .rev .st{margin-bottom:8px}
.rp .rev p{color:var(--body)}
.rp .rev .by{display:flex;align-items:center;gap:12px;margin-top:14px;padding-top:12px;border-top:1px solid #eee}
.rp .rev .av{width:40px;height:40px;border-radius:50%;background:var(--gold);color:#fff;display:grid;place-items:center;font-weight:700;flex:none}
.rp .rev .by b{display:block;color:var(--ink);font-size:15px}
.rp .rev .by span{font-size:12.5px;color:var(--muted)}
.rp .more{display:inline-block;margin-top:18px;color:var(--gold);font-weight:700;border-bottom:2px solid var(--gold);padding:6px 0}

/* offer */
.rp .stack{list-style:none;margin-top:18px}
.rp .stack li{display:flex;gap:12px;align-items:flex-start;padding:14px 0;border-bottom:1px dashed var(--line)}
.rp .stack .tk{flex:none;width:26px;height:26px;border-radius:50%;background:var(--green);color:#fff;display:grid;place-items:center;font-size:13px;font-weight:800;margin-top:2px}
.rp .stack b{color:var(--ink);display:block;font-size:16px}
.rp .stack span{font-size:14px;color:var(--muted)}
.rp .price{background:#fff;border:2px solid var(--gold);border-radius:24px;padding:24px 20px;text-align:center;box-shadow:0 20px 50px rgba(146,127,29,.15);margin-top:26px}
.rp .price .tag{display:inline-block;background:var(--cream);color:var(--gold);font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;padding:6px 12px;border-radius:999px}
.rp .price .amt{font-size:56px;font-weight:800;color:var(--ink);line-height:1;margin:14px 0 6px}
.rp .price .amt small{font-size:17px;color:var(--muted);font-weight:500}
.rp .price .why{font-size:14px;color:var(--muted);margin-bottom:16px}
.rp .price .when{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:16px;text-align:left}
.rp .price .when div{background:var(--soft);border-radius:10px;padding:8px 12px;font-size:12.5px}
.rp .price .when b{display:block;color:var(--ink);font-size:14px}

/* fit */
.rp .fit{background:var(--soft)}
.rp .fit .card{text-align:left}
.rp .fit .yes{background:#f2f8f4;border-color:#cfe6d8}
.rp .fit .no{background:#fbf3f3;border-color:#efd5d5}
.rp .fit ul{list-style:none;margin-top:8px}
.rp .fit li{padding:7px 0 7px 28px;position:relative;font-size:15px;color:var(--body)}
.rp .fit .yes li::before{content:"\2713";position:absolute;left:0;color:var(--green);font-weight:800}
.rp .fit .no li::before{content:"\2715";position:absolute;left:0;color:#c2410c;font-weight:800}

/* faq */
.rp .faq{max-width:800px;margin:26px auto 0}
.rp details{background:var(--soft);border:1px solid var(--line);border-radius:14px;margin-bottom:8px;padding:0 18px}
.rp summary{cursor:pointer;list-style:none;font-weight:600;color:var(--ink);padding:16px 0;min-height:52px;display:flex;align-items:center;justify-content:space-between;gap:14px;font-size:15.5px}
.rp summary::-webkit-details-marker{display:none}
.rp summary::after{content:"+";color:var(--gold);font-size:24px;line-height:1;flex:none}
.rp details[open] summary::after{content:"\2013"}
.rp details p{padding-bottom:16px;color:var(--muted);font-size:15px}

/* final */
.rp .final{text-align:center}
.rp .cd{display:flex;justify-content:center;gap:8px;margin:22px 0}
.rp .cd div{min-width:66px;border:1px solid rgba(219,190,44,.35);border-radius:14px;padding:10px 4px}
.rp .cd b{display:block;color:#fff;font-size:26px;font-weight:700;line-height:1.1}
.rp .cd span{font-size:11px;text-transform:uppercase;letter-spacing:.08em}
.rp .final .micro{color:#a9a5c4}
.rp .foot{background:#05001c;color:#7f7a9e;font-size:12.5px;text-align:center;padding:24px 0 100px}
.rp .foot a{color:#c9c6dc}
.rp .foot p+p{margin-top:6px}

/* sticky bar + whatsapp */
.rp .mbar{position:fixed;left:0;right:0;bottom:0;z-index:61;display:flex;align-items:center;gap:10px;background:#fff;border-top:1px solid var(--line);padding:9px 12px calc(9px + env(safe-area-inset-bottom));box-shadow:0 -6px 20px rgba(21,21,21,.10)}
.rp .mbar .av{width:40px;height:40px;border-radius:50%;object-fit:cover;object-position:top;background:var(--indigo);flex:none}
.rp .mbar .l{font-size:12px;color:var(--muted);line-height:1.35;white-space:nowrap;flex:1;min-width:0}
.rp .mbar .l b{display:block;color:var(--ink);font-size:14.5px;font-weight:700}
.rp .mbar .btn{width:auto;min-height:48px;padding:10px 18px;font-size:15.5px;font-weight:700;flex:none;background:var(--gold);color:#fff;border-radius:12px;box-shadow:none;position:relative;overflow:hidden;isolation:isolate}
.rp .btn.js-book::after{content:"";position:absolute;top:0;bottom:0;left:-50%;width:30%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.28),transparent);transform:skewX(-18deg);animation:rpShine 4.5s ease-in-out infinite;z-index:-1;pointer-events:none}
.rp .btn.js-book{position:relative;overflow:hidden;isolation:isolate}
.rp .fit .nn{margin:14px 0 0;font-size:12.5px;color:var(--muted)}
.rp .fit li b{color:var(--ink)}
.rp .who{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin:22px 0 20px}
.rp .who span{background:#fff;border:1px solid var(--line);border-radius:999px;padding:7px 13px;font-size:13.5px;font-weight:600;color:var(--ink)}
.rp .who .wl{background:none;border:0;padding:7px 4px;color:var(--gold);text-transform:uppercase;letter-spacing:.08em;font-size:12px;width:100%;text-align:center}
@media (min-width:901px){.rp .who .wl{width:auto}.rp .who{margin:30px 0 26px}}
.rp .curr{list-style:none;margin:24px auto 0;padding:6px 18px;max-width:820px;background:#fff;border:1px solid var(--line);border-radius:22px;box-shadow:0 12px 30px rgba(21,21,21,.06);text-align:left}
.rp .curr li{display:flex;gap:14px;align-items:flex-start;padding:16px 0;border-bottom:1px solid #f1ecd9}
.rp .curr li:last-child{border-bottom:0}
.rp .curr .n{flex:none;width:40px;height:40px;border-radius:12px;background:var(--indigo);color:var(--gold2);display:grid;place-items:center;font-size:15px;font-weight:800}
.rp .curr .n svg{width:22px;height:22px;fill:none;stroke:var(--gold2);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
@media (min-width:901px){.rp .curr .n svg{width:26px;height:26px}}
.rp .curr b{display:block;color:var(--ink);font-size:17px;font-weight:700;margin:1px 0 3px}
.rp .curr div span{display:block;color:var(--body);font-size:14.5px;line-height:1.5}
@media (min-width:901px){.rp .curr{padding:8px 34px;margin-top:36px}.rp .curr li{padding:20px 0;gap:20px;align-items:center}.rp .curr .n{width:48px;height:48px;font-size:17px}.rp .curr b{font-size:19px}.rp .curr div span{font-size:16px}}
.rp .curr .tl{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-top:9px;font-style:normal}
.rp .curr .ch{display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 10px 0 6px;background:#fff;border:1px solid var(--line);border-radius:8px;font-size:12.5px;font-weight:600;color:var(--ink);white-space:nowrap}
.rp .curr .ch svg{width:18px;height:18px;flex:none;background:#FBF8EC;border-radius:4px}
.rp .curr .ch img{width:18px;height:18px;border-radius:4px;object-fit:contain;flex:none}
.rp .curr .ch.tx{padding:0 10px;background:#FBF8EC;color:var(--muted)}
@media (min-width:901px){.rp .curr .ch{height:30px;font-size:13px}}
.rp .out .tm{font-size:11.5px;color:var(--muted);margin:10px auto 0;max-width:820px}
@media (min-width:901px){}
.rp .logos .partner{display:flex;align-items:center;justify-content:center;gap:14px;margin:22px auto 0;padding-top:18px;border-top:1px solid #f0ecdc;max-width:420px}
.rp .logos .partner span{font-size:11.5px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}
.rp .logos .partner img{height:44px;width:auto}
@media (min-width:901px){.rp .logos .partner{max-width:560px;margin-top:28px;padding-top:22px}.rp .logos .partner span{font-size:13px}.rp .logos .partner img{height:52px}}
@keyframes rpShine{0%,70%{left:-50%}95%,100%{left:130%}}
@media (prefers-reduced-motion:reduce){.rp .btn.js-book::after{display:none}}
@media (max-width:359px){.rp .mbar .av{display:none}}
.rp .wa{position:fixed;right:14px;bottom:calc(84px + env(safe-area-inset-bottom));z-index:60;width:52px;height:52px;border-radius:50%;background:#25D366;display:grid;place-items:center;box-shadow:0 8px 20px rgba(0,0,0,.22);opacity:0;pointer-events:none;transition:opacity .25s}
.rp .wa.on{opacity:1;pointer-events:auto}
.rp .wa svg{width:28px;height:28px;fill:#fff}

/* small screens */
@media (max-width:380px){.rp .mini .orgs img.o-boi{height:32px}.rp .mini .orgs img.o-bse{height:40px}.rp .mini .orgs .ab{padding:0 10px}.rp .mini .orgs .ab img{height:17px}}
@media (max-width:370px){
  .rp .hero h1{font-size:29px}
  .rp .hero .sub{display:none}
  .rp .facts b{font-size:12.5px}
}

/* desktop */
@media (min-width:901px){
  .rp{font-size:17px}
  .rp .w{padding:0 24px}
  .rp section{padding:84px 0}
  .rp h2{font-size:42px}
  .rp .btn{display:inline-flex;width:auto;padding:18px 32px}
  .rp .btn:hover{background:#7d6c17;transform:translateY(-2px)}
  .rp .micro{justify-content:flex-start}
  .rp .c .micro,.rp .final .micro{justify-content:center}
  .rp .nav{display:block;position:sticky;top:0;z-index:40;background:rgba(255,255,255,.97);backdrop-filter:blur(8px)}
  .rp .nav .w{height:70px}
  .rp .brand img{height:46px}.rp .brand b{font-size:15px}.rp .brand{font-size:13px}
  .rp .nav .live{display:none}
  .rp .nav .btn{display:inline-flex;font-size:15px;padding:11px 20px;min-height:0;box-shadow:none}
  .rp .hero{padding:36px 0 0;overflow:hidden}
  .rp .hero .w{display:grid;grid-template-columns:1.1fr .9fr;gap:36px;align-items:end}
  .rp .hero .txt{padding-bottom:64px}
  .rp .pill{padding:7px 14px;font-size:14px;margin-bottom:18px}
  .rp .hero h1{font-size:46px;margin-bottom:12px}
  .rp .mini{max-width:560px;margin-bottom:18px}
  .rp .mini .orgs{grid-template-columns:repeat(4,auto);justify-content:space-between}.rp .mini .orgs img.o-boi{height:30px}.rp .mini .orgs img.o-bse{height:40px}.rp .mini .orgs img.o-dnb{width:auto;height:26px;max-width:none}.rp .mini .orgs .ab{height:34px;padding:0 10px}.rp .mini .orgs .ab img{height:17px}
  .rp .hero .sub{font-size:18px;max-width:540px;margin-bottom:18px}
  .rp .facts{grid-template-columns:repeat(4,auto);justify-content:start;gap:10px;margin-bottom:20px}
  .rp .facts div{padding:10px 18px;text-align:left}
  .rp .facts small{font-size:12px}.rp .facts b{font-size:16px}
  .rp .photo{display:block;position:relative;align-self:end;max-width:440px;margin-left:auto}
  .rp .photo::before{content:"";position:absolute;left:8%;right:8%;bottom:0;top:22%;background:var(--indigo);border-radius:28px 28px 0 0}
  .rp .photo img{position:relative;width:100%}
  .rp .chip{position:absolute;background:var(--green);color:#fff;font-size:13px;font-weight:600;padding:8px 14px;border-radius:10px;box-shadow:0 8px 20px rgba(0,0,0,.18);white-space:nowrap}
  .rp .chip.a{left:-4%;top:44%}.rp .chip.b{right:-2%;top:58%}.rp .chip.c2{left:0;bottom:12%}
  .rp .rate{position:absolute;right:0;bottom:6%;background:#fff;border-radius:14px;padding:10px 14px;box-shadow:0 12px 28px rgba(0,0,0,.18);font-size:13px;color:var(--muted);line-height:1.3}
  .rp .rate b{display:block;color:var(--ink);font-size:16px}
  .rp .logos{padding:36px 0}
  .rp .logos .row{grid-template-columns:repeat(4,auto);justify-content:center;gap:24px 60px;max-width:none}.rp .logos img{height:64px}.rp .logos .sqr{height:76px}.rp .logos .wide{grid-column:auto;width:auto;height:52px;max-height:none}.rp .logos p{font-size:13px}
  .rp .career .tile img{height:44px}.rp .career .abans{height:34px}
  .rp .grid,.rp .swipe{display:grid;grid-auto-flow:row;grid-auto-columns:auto;overflow:visible;margin:40px 0 0;padding:0;gap:20px}
  .rp .g2{grid-template-columns:repeat(2,1fr)}.rp .g3{grid-template-columns:repeat(3,1fr)}.rp .g4{grid-template-columns:repeat(4,1fr)}
  .rp .hint{display:none}
  .rp .card{padding:28px;border-radius:24px}
  .rp .card h3{font-size:20px}.rp .card p{font-size:16px}
  .rp .turn{font-size:20px;margin-top:36px}
  .rp .mentor .w.top{display:grid;grid-template-columns:.85fr 1.15fr;gap:56px;align-items:center}
  .rp .mentor .pic{max-width:none;margin:0}
  .rp .stats{grid-template-columns:repeat(4,1fr)}
  .rp .slides-h{margin-top:56px}
  .rp .offer .w{display:grid;grid-template-columns:1.1fr .9fr;gap:48px;align-items:start}
  .rp .price{position:sticky;top:100px;margin-top:0;padding:32px}
  .rp .price .btn{width:100%}
  .rp .cd div{min-width:84px}.rp .cd b{font-size:34px}
  .rp .inline-cta .btn{width:auto}
  .rp .mbar{display:none}
  .rp .wa{bottom:24px;right:24px;width:58px;height:58px;opacity:1;pointer-events:auto}
  .rp .foot{padding-bottom:40px}
}

/* booking buttons are <button> elements */
.rp button{font:inherit;line-height:inherit;border:0;cursor:pointer}
.rp button.strip{width:100%}

/* modal ribbon */
@keyframes ribbonShimmer{0%{transform:translateX(-100%)}100%{transform:translateX(200%)}}
.ribbon-shimmer::after{content:"";position:absolute;inset:0;width:45%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent);animation:ribbonShimmer 2.8s infinite ease-in-out}
`;

function Countdown() {
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    const tick = () =>
      setLeft(Math.floor((Date.parse(EVENT.start) - Date.now()) / 1000));
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  if (left !== null && left <= 0) return null;

  const s = left ?? 0;
  const parts: [string, number][] = [
    ["Days", Math.floor(s / 86400)],
    ["Hours", Math.floor((s % 86400) / 3600)],
    ["Min", Math.floor((s % 3600) / 60)],
    ["Sec", s % 60],
  ];

  return (
    <div className="cd">
      {parts.map(([label, value]) => (
        <div key={label}>
          <b>{String(value).padStart(2, "0")}</b>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}

export default function StockMarketAnalysisWebinar() {
  const router = useRouter();
  const pathname = usePathname();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [form, setForm] = useState<SeatFormState>({
    name: "",
    email: "",
    phone: "",
  });
  const [submittedData, setSubmittedData] = useState<SeatFormState | null>(
    null,
  );
  const [errorMsg, setErrorMsg] = useState("");
  const [showWhatsApp, setShowWhatsApp] = useState(false);

  useEffect(() => {
  const sendVisitEvents = () => {
    if (typeof window.fbq !== "function") return false;

    window.fbq("track", "PageView");
    window.fbq("track", "ViewContent", {
      content_name: "Stock Market Analysis Webinar",
      content_category: "Webinar",
      content_ids: ["stock-market-analysis-webinar"],
      content_type: "product",
      value: 99.0,
      currency: "INR",
    });
    return true;
  };

  if (sendVisitEvents()) return;

  let attempts = 0;
  const timer = window.setInterval(() => {
    attempts += 1;
    if (sendVisitEvents() || attempts >= 25) {
      window.clearInterval(timer);
    }
  }, 200);

  return () => window.clearInterval(timer);
}, [pathname]);

  useEffect(() => {
    const onScroll = () => setShowWhatsApp(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setIsModalOpen(false);
    }
    if (isModalOpen) {
      window.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isModalOpen]);

  function openBookingModal() {
    setErrorMsg("");
    setIsModalOpen(true);
  }

  async function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
      setErrorMsg(
        "Please fill in your name, email address, and WhatsApp number.",
      );
      return;
    }

    setErrorMsg("");
    setIsProcessing(true);

    try {
      const res = await fetch("/api/webinar/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const sessionData = await res.json();

      if (!res.ok || !sessionData.payments_session_id) {
        throw new Error(sessionData.error || "Failed to initialize payment.");
      }

      const ZPaymentsCtor = (window as any).ZPayments;
      if (!ZPaymentsCtor) {
        throw new Error(
          "Zoho payment widget failed to load. Please refresh and try again.",
        );
      }

      const instance = new ZPaymentsCtor({
        account_id: sessionData.account_id,
        domain: "IN",
        otherOptions: {
          api_key: sessionData.api_key,
        },
      });

      const icEventId = `ic_${sessionData.payments_session_id}`;
      window.fbq?.(
        "track",
        "InitiateCheckout",
        {
          content_ids: ["stock-market-analysis-webinar"],
          content_type: "product",
          num_items: 1,
          value: 99.0,
          currency: "INR",
        },
        { eventID: icEventId },
      );

      try {
        const paymentResult = await instance.requestPaymentMethod({
          amount: "99",
          currency_code: "INR",
          payments_session_id: sessionData.payments_session_id,
          currency_symbol: "₹",
          business: "Prashanti Academy",
          description: "Stock Market Analysis Webinar (3 Jan 2027)",
          address: {
            name: form.name,
            email: form.email,
            phone: form.phone,
          },
        });

        if (paymentResult?.payment_id) {
          // const verifyRes = await fetch("/api/webinar/verify", {
          //   method: "POST",
          //   headers: { "Content-Type": "application/json" },
          //   body: JSON.stringify({
          //     payment_id: paymentResult.payment_id,
          //     name: form.name,
          //     email: form.email,
          //     phone: form.phone,
          //     event_source_url: window.location.href,
          //   }),
          // });
          const searchParams = new URLSearchParams(window.location.search);
  const utm = {
    source: searchParams.get("utm_source") || "",
    medium: searchParams.get("utm_medium") || "",
    campaign: searchParams.get("utm_campaign") || "",
    term: searchParams.get("utm_term") || "",
    content: searchParams.get("utm_content") || "",
  };

  const verifyRes = await fetch("/api/webinar/verify", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      payment_id: paymentResult.payment_id,
      name: form.name,
      email: form.email,
      phone: form.phone,
      event_source_url: window.location.href,
      utm,
    }),
  });

          if (!verifyRes.ok) {
            throw new Error(
              "Payment captured, but verification email failed. Contact support.",
            );
          }

          const purchaseEventId = `purchase_${paymentResult.payment_id}`;
          window.fbq?.(
            "track",
            "Purchase",
            {
              value: 99.0,
              currency: "INR",
              content_ids: ["stock-market-analysis-webinar"],
              content_type: "product",
              num_items: 1,
            },
            { eventID: purchaseEventId },
          );

          setSubmittedData({ ...form });
          setIsModalOpen(false);
          router.push(
            `/webinar/thank-you?payment_id=${encodeURIComponent(
              paymentResult.payment_id,
            )}&name=${encodeURIComponent(form.name.trim())}`,
          );
        }
      } finally {
        await instance.close();
      }
    } catch (err: any) {
      setErrorMsg(
        err?.message || "Payment was cancelled or failed. Please try again.",
      );
    } finally {
      setIsProcessing(false);
    }
  }

  return (
    <main>
      <Script
        src="https://static.zohocdn.com/zpay/zpay-js/v1/zpayments.js"
        strategy="afterInteractive"
      />

      <Script id="meta-pixel-webinar" strategy="afterInteractive">
        {`
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '${META_PIXEL_ID}');
          fbq('track', 'PageView');
        `}
      </Script>
      <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
        rel="stylesheet"
      />
      <style dangerouslySetInnerHTML={{ __html: PAGE_CSS }} />

      <div className="rp" id="rp-top">

        <button type="button" onClick={openBookingModal} className="strip js-book" aria-label="Live webinar on Zoom, only &#8377;99. Book your seat">
      <span className="mq" aria-hidden="true">
      <span className="mq-g">
      <span className="mq-i"><i className="dot"></i>LIVE WEBINAR ON ZOOM</span>
      <span className="mq-i"><b>{EVENT.dateLong}</b>&nbsp;&middot;&nbsp;<span>{EVENT.time}</span></span>
      <span className="mq-i">Only&nbsp;<b>&#8377;99</b></span>
      <span className="mq-i">6 modules in 90 minutes</span>
      <span className="mq-i">Live Q&amp;A with Rajat Prasad</span>
      <span className="mq-i">Learn to read charts on your own</span></span>
      <span className="mq-g" aria-hidden="true">
      <span className="mq-i"><i className="dot"></i>LIVE WEBINAR ON ZOOM</span>
      <span className="mq-i"><b>{EVENT.dateLong}</b>&nbsp;&middot;&nbsp;<span>{EVENT.time}</span></span>
      <span className="mq-i">Only&nbsp;<b>&#8377;99</b></span>
      <span className="mq-i">6 modules in 90 minutes</span>
      <span className="mq-i">Live Q&amp;A with Rajat Prasad</span>
      <span className="mq-i">Learn to read charts on your own</span></span></span></button>

       <header className="nav">
          <div className="w">
            <div className="brand">
              <img src="https://rajatprasad.com/wp-content/uploads/2026/10/WhatsApp_Image_2026-10-01_at_17.16.41-removebg-preview-e1790855980539.png" alt="Rajat Prasad" width="46" height="42" />
              <div><b>Rajat Prasad</b>with Prashanti Academy</div>
            </div>
            <span className="live"><i></i> LIVE WEBINAR</span>
            <a className="btn js-book" href="#offer">Book my seat &middot; &#8377;99</a>
          </div>
        </header>

        {/* hero */}
        <section className="hero">
          <div className="w">
            <div className="txt">
              <span className="pill"><i></i> LIVE WEBINAR <span style={{ color: "var(--muted)", fontWeight: "600" }}>&middot; for beginners</span></span>
              <h1>Learn How to Read <em>Stock Market Charts</em> On Your Own</h1>

              {/* mobile only */}
              <div className="mini">
                <img src="https://rajatprasad.com/wp-content/uploads/2026/11/Section4_Image2-150x150.png" alt="Rajat Prasad" width="58" height="58" fetchPriority="high" />
                <div>
                  <b>Rajat Prasad</b>
                  <span>Former Bank of India treasury &middot; 25+ years</span>
                </div>
                <div className="orgs">
      <img className="o-boi" src="/webinar/bank-of-india.webp" alt="Bank of India" />
      <img className="o-bse" src="/webinar/bse.webp" alt="BSE" />
      <img className="o-dnb" src="/webinar/dun-and-bradstreet.webp" alt="Dun &amp; Bradstreet" />
      <span className="ab"><img src="/webinar/abans-group.webp" alt="Abans Group" /></span></div>
              </div>

              <p className="sub"><b>Stop guessing. Stop following tips.</b> Learn candlesticks, trends and support levels on real charts, live, from a former bank treasury head.</p>
              <div className="facts">
                <div><small>Date</small><b>{EVENT.dateShort}</b></div>
                <div><small>Time</small><b>{EVENT.timeShort}</b></div>
                <div className="p"><small>Fee</small><b>&#8377;99</b></div>
              </div>
              <button type="button" onClick={openBookingModal} className="btn js-book">Book my seat for &#8377;99 &rarr;</button>
              <div className="pay"><span className="pl"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 9h-1V7a4 4 0 0 0-8 0v2H7a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-9a2 2 0 0 0-2-2zm-7-2a2 2 0 0 1 4 0v2h-4zm3 9.7V18h-2v-1.3a2 2 0 1 1 2 0z"/></svg>100% secure payment</span><div className="plogos"><img src="/webinar/upi.webp" alt="UPI" />
      <img src="/webinar/google-pay.webp" alt="Google Pay" />
      <img src="/webinar/phonepe.webp" alt="PhonePe" />
      <img src="/webinar/rupay.webp" alt="RuPay" />
      <img src="/webinar/visa.webp" alt="Visa" />
      <img src="/webinar/mastercard.webp" alt="Mastercard" /></div></div>
            </div>
            <div className="photo">
              <picture><source media="(max-width:900px)" srcSet="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" />
      <img src="https://rajatprasad.com/wp-content/uploads/2026/11/Section1_Image1-725x1024.png" alt="Rajat Prasad" width="440" height="621" /></picture>
              <div className="rate"><b>25+ years</b>bank &amp; treasury markets</div>
            </div>
          </div>
        </section>

        {/* logos */}
        <div className="logos">
          <div className="w">
            <p>Trusted to train professionals at</p>
            <div className="row">
              <img src="/webinar/bse.webp" alt="BSE" />
              <img className="sqr" src="/webinar/fimmda.webp" alt="FIMMDA" />
              <img className="wide" src="/webinar/dun-and-bradstreet.webp" alt="Dun &amp; Bradstreet" />
              <img className="wide" src="/webinar/indian-institute-of-banking-and-finance.webp" alt="Indian Institute of Banking &amp; Finance" />
            </div>
            <div className="partner"><span>In partnership with</span><img src="/webinar/smc-global-securities.webp" alt="SMC Global Securities" /></div>
          </div>
        </div>

        {/* problem */}
        <section className="pain">
          <div className="w c">
            <span className="eyebrow">Sound familiar?</span>
            <h2>Still buying stocks on <em>tips</em>?</h2>
            <div className="swipe g3">
              <div className="card"><p className="q">&ldquo;I buy on Telegram and WhatsApp tips.&rdquo;</p><p>Then I don&apos;t know when to hold, when to exit, or why the price fell.</p></div>
              <div className="card"><p className="q">&ldquo;Charts look like random lines.&rdquo;</p><p>Candles, RSI, moving averages: everyone talks about them, but nobody explains them simply.</p></div>
              <div className="card"><p className="q">&ldquo;YouTube made me more confused.&rdquo;</p><p>Hundreds of strategies and no structure. I don&apos;t know where to start.</p></div>
            </div>
            <p className="hint">Swipe &rarr;</p>
            <p className="turn">In one live session you get <b>a clear, step-by-step method to read any chart</b>, so you can understand the market and make your own decisions.</p>
          </div>
        </section>

        {/* modules */}
        <section className="out" id="learn">
          <div className="w c">
            <span className="eyebrow">What you will learn</span>
            <h2>6 modules. <em>One live session.</em></h2>
            <p className="olead">From your first share to a complete portfolio, explained live by Rajat on real charts and real examples.</p>
            <ol className="curr">
      <li><span className="n" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 21h18M5 21V10m4 11V10m6 11V10m4 11V10M2 10l10-6 10 6"/></svg></span><div><b>Stock market basics</b><span>Why prices really move, and the one habit that separates investors from speculators.</span><em className="tl"><span className="ch"><img src="/webinar/nse.png" alt="" width="18" height="18" />NSE</span><span className="ch"><img src="/webinar/bse.png" alt="" width="18" height="18" />BSE</span><span className="ch"><img src="/webinar/nse.png" alt="" width="18" height="18" />Nifty 50</span><span className="ch"><img src="/webinar/bse.png" alt="" width="18" height="18" />Sensex</span></em></div></li>
      <li><span className="n" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="7" y="7" width="10" height="10" rx="2"/><path d="M10 10h4v4h-4zM9 3v4m6-4v4M9 17v4m6-4v4M3 9h4m-4 6h4m10-6h4m-4 6h4"/></svg></span><div><b>Study companies with AI</b><span>5 tools Indian investors use to check a company&apos;s health in minutes.</span><em className="tl"><span className="ch"><img src="/webinar/screener.png" alt="" width="18" height="18" />Screener</span><span className="ch"><img src="/webinar/trendlyne.png" alt="" width="18" height="18" />Trendlyne</span><span className="ch"><img src="/webinar/tickertape.png" alt="" width="18" height="18" />Tickertape</span><span className="ch"><img src="/webinar/chartink.png" alt="" width="18" height="18" />Chartink</span></em></div></li>
      <li><span className="n" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 3v4m0 10v4M17 3v2m0 12v4"/><rect x="5" y="7" width="4" height="10" rx="1"/><rect x="15" y="5" width="4" height="12" rx="1"/></svg></span><div><b>Read stock charts</b><span>Trends, support and resistance, and the 3 indicators actually worth knowing.</span><em className="tl"><span className="ch"><img src="/webinar/tradingview.png" alt="" width="18" height="18" />TradingView</span><span className="ch"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 17l4-5 4 3 5-7 7 4" stroke="#151515" strokeWidth="1.6" fill="none" strokeLinejoin="round"/><path d="M2 16c5-2 9-5 20-7" stroke="#927F1D" strokeWidth="2.2" fill="none" strokeLinecap="round"/></svg>Moving averages</span><span className="ch"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 7h20M2 17h20" stroke="#c9c2a3" strokeWidth="1.2" strokeDasharray="2 2"/><path d="M2 14l3-6 4 9 4-11 4 8 5-5" stroke="#4f46e5" strokeWidth="1.8" fill="none" strokeLinejoin="round"/></svg>RSI</span><span className="ch"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 8c5-4 9 2 20-3M2 20c5-3 9 1 20-4" stroke="#1f7a57" strokeWidth="1.5" fill="none"/><path d="M2 14c5-3 9 2 20-3" stroke="#927F1D" strokeWidth="2" fill="none" strokeDasharray="3 2"/></svg>Bollinger Bands</span></em></div></li>
      <li><span className="n" aria-hidden="true"><svg viewBox="0 0 24 24"><ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/></svg></span><div><b>Mutual funds made simple</b><span>How to spot a consistent fund, and the plan choice most people get wrong.</span></div></li>
      <li><span className="n" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 9 9h-9z"/><path d="M15 2.5A9 9 0 0 1 21.5 9H15z"/></svg></span><div><b>Build a balanced portfolio</b><span>Why one stock or sector is never enough, and a simple mix for your goals.</span></div></li>
      <li><span className="n" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 8V4m-2 0h4M9 14h.01M15 14h.01M2 13v3m20-3v3"/></svg></span><div><b>Algo trading, explained</b><span>What trading rules, backtesting and broker APIs really mean, without the hype.</span><em className="tl"><span className="ch"><img src="/webinar/python.png" alt="" width="18" height="18" />Python</span><span className="ch"><img src="/webinar/zerodha.png" alt="" width="18" height="18" />Zerodha</span><span className="ch"><img src="/webinar/upstox.png" alt="" width="18" height="18" />Upstox</span><span className="ch"><img src="/webinar/angel-one.png" alt="" width="18" height="18" />Angel One</span><span className="ch"><img src="/webinar/smc-global.png" alt="" width="18" height="18" />SMC Global</span></em></div></li></ol>
            <p className="tm">SMC Global is our partner. Other names and logos belong to their owners and only show the tools discussed, with no affiliation or endorsement.</p>
            <p className="otease">All 6 modules, explained live by Rajat in 90 minutes, plus Q&amp;A. <b>Join to see it in action.</b></p>
            <div className="inline-cta"><button type="button" onClick={openBookingModal} className="btn js-book">Unlock all 6 modules for &#8377;99 &rarr;</button></div>
          </div>
        </section>

        {/* mentor */}
        <section className="dark mentor" id="mentor">
          <div className="w top">
            <div className="pic"><img src="https://rajatprasad.com/wp-content/uploads/2026/11/Section4_Image2-788x1024.png" alt="Rajat Prasad" loading="lazy" width="320" height="400" /></div>
            <div>
              <span className="eyebrow" style={{ color: "var(--gold2)" }}>Learn from a real treasury professional</span>
              <h2>Rajat Prasad</h2>
              <p className="role">Certified Treasury Manager &middot; CEO, Prashanti Forex</p>
              <p>Not a social media trader. Rajat spent two decades on bank and corporate treasury desks, and is empanelled with BSE to advise businesses on currency risk. Now he teaches that discipline in simple language.</p>
              <div className="stats">
                <div><b>25+</b><span>years in markets</span></div>
                <div><b>7 yrs</b><span>Bank of India desk</span></div>
                <div><b>11 yrs</b><span>Group Treasury Head</span></div>
                <div><b>6</b><span>institutes trained at</span></div>
              </div>
              <div className="career"><small>Worked at</small>
      <span className="tile"><img src="/webinar/bank-of-india.webp" alt="Bank of India" /></span><img className="abans" src="/webinar/abans-group.webp" alt="Abans Group" /></div>
            </div>
          </div>
        </section>

        {/* reviews */}
        <section style={{ background: "var(--cream)" }} id="reviews">
          <div className="w c">
            <span className="eyebrow">Student reviews</span>
            <h2>What his students say</h2>
            <div className="score"><span className="st">&#9733;&#9733;&#9733;&#9733;&#9733;</span> 5.0 from verified students</div>
            <div className="swipe g3">
              <div className="card rev"><div className="st">&#9733;&#9733;&#9733;&#9733;&#9733;</div><p>&ldquo;Before joining, the market felt like a chaotic puzzle. Rajat sir breaks down candlestick patterns and price action into practical strategies. The focus is risk management and discipline, not empty stock tips.&rdquo;</p><div className="by"><div className="av">A</div><div><b>Aakanksha</b><span>Verified student &middot; Stock Market Trading</span></div></div></div>
              <div className="card rev"><div className="st">&#9733;&#9733;&#9733;&#9733;&#9733;</div><p>&ldquo;Simple, practical and easy to understand, even for beginners. Every session was backed by real market examples, which helped me build confidence in analysing charts.&rdquo;</p><div className="by"><div className="av">T</div><div><b>Tanishq</b><span>Verified student &middot; Stock Market Trading</span></div></div></div>
              <div className="card rev"><div className="st">&#9733;&#9733;&#9733;&#9733;&#9733;</div><p>&ldquo;He explains candlestick patterns very clearly with real market examples. Highly recommended for anyone who wants to learn stock analysis in a practical way.&rdquo;</p><div className="by"><div className="av">K</div><div><b>Khushboo</b><span>Verified student &middot; Stock Analysis Course</span></div></div></div>
            </div>
            <p className="hint">Swipe &rarr;</p>
          </div>
        </section>

        {/* offer */}
        <section className="offer" id="offer">
          <div className="w">
            <div>
              <span className="eyebrow">What you get</span>
              <h2>Everything you get for just <em>&#8377;99</em></h2>
              <ul className="stack">
                <li><span className="tk">&#10003;</span><div><b>90-minute live session, 6 modules</b><span>Market basics, AI tools, charts, mutual funds, portfolio and algo trading.</span></div></li>
                <li><span className="tk">&#10003;</span><div><b>45-minute live Q&amp;A with Rajat</b><span>Ask your own questions about charts, tools and learning paths.</span></div></li>
                <li><span className="tk">&#10003;</span><div><b>Quiz: 3 people get a 1-to-1 meeting with Rajat</b><span>Selection details are shared during the webinar.</span></div></li>
                <li><span className="tk">&#10003;</span><div><b>Attendee-only course offer</b><span>A short 15-minute overview of Prashanti Academy courses. Joining is your choice.</span></div></li>
              </ul>
            </div>
            <div className="price">
              <span className="tag">Live webinar seat</span>
              <div className="amt">&#8377;99 <small>only</small></div>
              <p className="why">Less than a movie ticket, for 150 minutes with a treasury professional.</p>
              <button type="button" onClick={openBookingModal} className="btn js-book">Book my seat now &rarr;</button>
              <div className="pay"><span className="pl"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 9h-1V7a4 4 0 0 0-8 0v2H7a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-9a2 2 0 0 0-2-2zm-7-2a2 2 0 0 1 4 0v2h-4zm3 9.7V18h-2v-1.3a2 2 0 1 1 2 0z"/></svg>100% secure payment</span><div className="plogos"><img src="/webinar/upi.webp" alt="UPI" />
      <img src="/webinar/google-pay.webp" alt="Google Pay" />
      <img src="/webinar/phonepe.webp" alt="PhonePe" />
      <img src="/webinar/rupay.webp" alt="RuPay" />
      <img src="/webinar/visa.webp" alt="Visa" />
      <img src="/webinar/mastercard.webp" alt="Mastercard" /></div></div>
              <div className="when">
                <div>Date<b>{EVENT.dateShort}</b></div>
                <div>Time<b>{EVENT.time}</b></div>
              </div>
            </div>
          </div>
        </section>

        {/* who is it for */}
        <section className="fit">
          <div className="w c">
            <span className="eyebrow">Is this for you?</span>
            <h2>Be honest with yourself</h2>
            <div className="grid g2">
              <div className="card yes"><h3>This is for you if</h3><ul>
      <li>You are new to the stock market, or you have a demat account but never learned charts</li>
      <li>You buy stocks on tips, news or WhatsApp forwards and want to check them yourself</li>
      <li>You open a chart and see only red and green candles, with no idea what they mean</li>
      <li>You want to understand <b>why</b> a price moves, not just copy someone</li>
      <li>You want to plan your entry, exit and stop-loss before you trade</li>
      <li>You care about managing risk and protecting your money</li></ul></div>
              <div className="card no"><h3>Not for you if</h3><ul>
      <li>You want stock tips or buy/sell calls</li>
      <li>You want guaranteed or quick returns</li>
      <li>You are looking for a &quot;get rich fast&quot; system</li>
      <li>You are not willing to practise on charts after the session</li></ul><p className="nn">This is an educational session. No investment advice is given.</p></div>
            </div>
            <div className="who"><span className="wl">Perfect for</span><span>Students</span><span>Working professionals</span><span>Business owners</span><span>Homemakers</span><span>Retired investors</span><span>New demat account holders</span></div>
            <button type="button" onClick={openBookingModal} className="btn js-book">Yes, this is for me. Book for &#8377;99 &rarr;</button>
          </div>
        </section>

        {/* faq */}
        <section id="faq">
          <div className="w">
            <div className="c"><span className="eyebrow">Questions</span><h2>Frequently asked questions</h2></div>
            <div className="faq">
              <details><summary>I&apos;m a complete beginner. Will I understand?</summary><p>Yes. The session starts from zero, in simple words, with real charts.</p></details>
              <details><summary>Which language is the webinar in?</summary><p>{EVENT.language}</p></details>
              <details><summary>How do I join?</summary><p>After payment, you get the Zoom link on WhatsApp and email. Join from your phone or laptop.</p></details>
              <details><summary>Will you give stock tips?</summary><p>No. This is an educational session on reading charts. It does not give personal investment advice or buy/sell calls.</p></details>
              <details><summary>Why only &#8377;99?</summary><p>It&apos;s an introduction to how Rajat teaches. At the end there is a short overview of the full courses, which you can join or skip.</p></details>
            </div>
          </div>
        </section>

        {/* final cta */}
        <section className="dark final">
          <div className="w">
            <span className="eyebrow" style={{ color: "var(--gold2)" }}>Webinar starts in</span>
            <h2>Stop guessing. <em style={{ color: "var(--gold2)", fontStyle: "normal" }}>Start reading charts.</em></h2>
            <Countdown />
            <button type="button" onClick={openBookingModal} className="btn js-book">Book my seat for &#8377;99 &rarr;</button>
            <div className="pay"><span className="pl"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 9h-1V7a4 4 0 0 0-8 0v2H7a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-9a2 2 0 0 0-2-2zm-7-2a2 2 0 0 1 4 0v2h-4zm3 9.7V18h-2v-1.3a2 2 0 1 1 2 0z"/></svg>100% secure payment</span><div className="plogos"><img src="/webinar/upi.webp" alt="UPI" />
      <img src="/webinar/google-pay.webp" alt="Google Pay" />
      <img src="/webinar/phonepe.webp" alt="PhonePe" />
      <img src="/webinar/rupay.webp" alt="RuPay" />
      <img src="/webinar/visa.webp" alt="Visa" />
      <img src="/webinar/mastercard.webp" alt="Mastercard" /></div></div>
          </div>
        </section>

        <footer className="foot">
          <div className="w">
            <p>For educational purposes only. Rajat Prasad and Prashanti Academy do not give investment advice or buy/sell recommendations. No returns or outcomes are promised. Market investments are subject to risk.</p>
            <p>&copy; Prashanti Academy &middot; <a href="https://www.prashantiacademy.in">prashantiacademy.in</a> &middot; <a href="https://rajatprasad.com">rajatprasad.com</a></p>
          </div>
        </footer>

        {!isModalOpen && (
          <>
        <a className={showWhatsApp ? "wa on" : "wa"} href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.6a10.6 10.6 0 0 1-5.4-1.5l-.4-.2-3.9 1 1-3.8-.2-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.6 3.6 0 0 0-1.1 2.7 6.3 6.3 0 0 0 1.3 3.3 14.4 14.4 0 0 0 5.5 4.9c2 .9 2.8.9 3.9.8a3.3 3.3 0 0 0 2.2-1.5 2.7 2.7 0 0 0 .2-1.5c-.1-.2-.3-.3-.6-.4z"/></svg></a>

        <div className="mbar">
          <img className="av" src="https://rajatprasad.com/wp-content/uploads/2026/11/Section4_Image2-150x150.png" alt="" width="40" height="40" loading="lazy" />
          <div className="l"><b>&#8377;99 &middot; Live on Zoom</b><span>{EVENT.dateShort}</span>, <span>{EVENT.timeShort}</span></div>
          <button type="button" onClick={openBookingModal} className="btn js-book">Book my seat</button>
        </div>
          </>
        )}
      </div>

      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-webinar-title"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="relative w-full max-w-md overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Ribbon */}
            <div className="ribbon-shimmer relative overflow-hidden bg-linear-to-r from-[#05085E] via-blue-900 to-[#05085E] px-6 py-3 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                    {EVENT.dateFull} • {EVENT.time}
                  </p>
                  <h2
                    id="modal-webinar-title"
                    className="mt-0.5 text-lg font-extrabold text-white"
                  >
                    Stock Market Analysis Webinar
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  aria-label="Close modal"
                  className="cursor-pointer rounded-full bg-white/10 p-1.5 text-slate-200 transition hover:bg-white/20 hover:text-white"
                >
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
            </div>


            {REGISTRATIONS_OPEN ? (
            <div className="p-6">
              <div className="mb-4 flex items-center justify-between rounded-xl border border-amber-300/60 bg-amber-50 px-4 py-2.5 text-xs">
                <span className="font-semibold text-slate-800">
                  Live Webinar Seat Fee
                </span>
                <span className="text-base font-extrabold text-[#05085E]">
                  ₹99
                </span>
              </div>

              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="modal-name"
                    className="mb-1 block text-xs font-bold uppercase tracking-wide text-slate-700"
                  >
                    Full Name
                  </label>
                  <input
                    id="modal-name"
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#05085E] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="modal-email"
                    className="mb-1 block text-xs font-bold uppercase tracking-wide text-slate-700"
                  >
                    Email Address (Zoom link will be sent here)
                  </label>
                  <input
                    id="modal-email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#05085E] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="modal-phone"
                    className="mb-1 block text-xs font-bold uppercase tracking-wide text-slate-700"
                  >
                    WhatsApp Number
                  </label>
                  <input
                    id="modal-phone"
                    type="tel"
                    required
                    placeholder="e.g. 99300 93014"
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#05085E] focus:outline-none"
                  />
                </div>

                {errorMsg && (
                  <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full cursor-pointer rounded-xl bg-amber-400 px-5 py-3.5 text-sm font-extrabold text-slate-950 shadow-md transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isProcessing ? "Please wait..." : "Reserve my seat for ₹99"}
                </button>
              </form>

              {submittedData && (
                <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs text-emerald-950">
                  <p className="font-bold">
                    Details saved for {submittedData.name} (₹99)
                  </p>
                  <p className="mt-1 text-emerald-800">
                    Zoom link will be sent to{" "}
                    <strong>{submittedData.email}</strong>
                  </p>
                </div>
              )}
            </div>
            ) : (
            <div className="p-6 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-amber-700">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 6v6l4 2m6-2a10 10 0 11-20 0 10 10 0 0120 0z"
                  />
                </svg>
              </div>

              <h3 className="mt-4 text-xl font-extrabold text-[#05085E]">
                Registrations Closed
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Thank you for your interest. Registrations for the Stock Market
                Analysis Webinar ({EVENT.dateFull}) are now closed.
              </p>

              <div className="mt-6 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="w-full cursor-pointer rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                >
                  Okay
                </button>
              </div>
            </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}