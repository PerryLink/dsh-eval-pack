# dsh-eval-pack

**सटीक JSON समानता के साथ एक छोटे eval पैक की केस-दर-केस तुलना करें और तुरंत पास दर, विफल ID और `pass@k` प्राप्त करें।**

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE) [![npm](https://img.shields.io/npm/v/dsh-eval-pack?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-eval-pack) [![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-eval-pack/ci.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-eval-pack/actions/workflows/ci.yml) [![dshfind](https://dshfind.com/api/badge/PerryLink/dsh-eval-pack?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-eval-pack?ref=badge) [![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-eval-pack)

![dsh-eval-pack real tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-eval-pack-tool-card-2026-12-13.png)

*वास्तविक स्क्रीनशॉट (2026-12-13, DSH `dsh-v0.3.0-rc.1`): `eval_grade` `case-02` (`12.34` बनाम `12.35`) के लिए `grade fail` रिपोर्ट करता हुआ, साथ में `eval_pack_lint`, `eval_summary` (2/3) और `eval_pass_at_k` (pass@3 औसत 0.9)।*

## अवलोकन

`dsh-eval-pack` DeepSeek Harness के लिए पूरी तरह स्थानीय और नियतात्मक eval-pack लिंटर और सटीक JSON समानता ग्रेडर है। यह पैक स्कीमा मान्य करने, केसों को कैनोनिकल रूप से ग्रेड करने, पास दरों का सारांश निकालने और निष्पक्ष `pass@k` (`1 - C(n-c, k) / C(n, k)`) की गणना करने के लिए चार R0 केवल-पठन टूल (`eval_pack_lint`, `eval_grade`, `eval_summary`, `eval_pass_at_k`) प्रदान करता है।

## त्वरित शुरुआत

1. अपने DeepSeek Harness प्रोफ़ाइल में `dsh-eval-pack` इंस्टॉल करें:

```sh
dsh plugin --profile web add dsh-eval-pack
```

2. माउंट की गई पंक्ति सत्यापित करें:

```sh
dsh --profile web --dump-config | grep dsh-eval-pack
# Windows PowerShell
dsh --profile web --dump-config | Select-String dsh-eval-pack
```

3. बंडल किया गया सिंथेटिक क्विकस्टार्ट नमूना चलाएँ:

```sh
pnpm install --frozen-lockfile && pnpm build
node samples/quickstart/run.mjs --check
```

## मुख्य क्षमताएँ

- **पैक संरचना लिंट (`eval_pack_lint`)**: `name`, `version`, गैर-रिक्त `tasks` और अद्वितीय कार्य ID को मान्य करता है।
- **कैनोनिकल JSON समानता (`eval_grade`)**: ऐरे क्रम को सुरक्षित रखते हुए ऑब्जेक्ट कुंजियों को पुनरावर्ती रूप से क्रमबद्ध करता है, फिर `expected` और `actual` के बीच सटीक बाइट तुलना करता है।
- **रन सारांश (`eval_summary`)**: `total`, `passed`, `failed`, छह-दशमलव `pass_rate` और विफल कार्य ID की गणना करता है।
- **सटीक निष्पक्ष `pass@k` (`eval_pass_at_k`)**: सटीक प्रति-कार्य और औसत `pass@k` के लिए BigInt द्विपद का उपयोग करता है और अमान्य इनपुट (`k > samples`, `correct > samples`) को अस्वीकार करता है।

## यह कैसे काम करता है

![dsh-eval-pack lint, canonical comparison, and summary pipeline](docs/assets/dsh-eval-pack-flow-v5-light.svg)

सभी चार टूल शुद्ध R0 केवल-पठन फ़ंक्शन हैं: JSON पेलोड टूल तर्कों के माध्यम से पास किए जाते हैं, कैनोनिकल रूप से सामान्यीकृत, ग्रेड और मेमोरी में सारांशित किए जाते हैं — शून्य फ़ाइल लेखन, शून्य नेटवर्क कॉल और शून्य LLM कॉल के साथ।

## कमांड, टूल और UI

| टूल | प्रकार | जोखिम | विवरण |
| :--- | :--- | :--- | :--- |
| `eval_pack_lint` | मॉडल टूल | R0 केवल-पठन | पैक `name`, `version`, गैर-रिक्त `tasks` और अद्वितीय कार्य ID मान्य करता है |
| `eval_grade` | मॉडल टूल | R0 केवल-पठन | एकल केस के लिए नियतात्मक कैनोनिकल JSON समानता ग्रेडिंग |
| `eval_summary` | मॉडल टूल | R0 केवल-पठन | रन के लिए पास संख्या, पास दर और विफल कार्य ID का सारांश |
| `eval_pass_at_k` | मॉडल टूल | R0 केवल-पठन | सैंपलिंग गणनाओं में निष्पक्ष `pass@k` और औसत की गणना |

## कॉन्फ़िगरेशन

टूल पैरामीटर स्कीमा के लिए [docs/configuration.md](docs/configuration.md) देखें। यह प्लगइन कोई प्लगइन-स्तरीय कॉन्फ़िगरेशन कुंजी घोषित नहीं करता।

## सुरक्षा सीमाएँ, अनुमतियाँ और ज्ञात सीमाएँ

- **घोषित क्षमता**: केवल `tools:register`; शून्य फ़ाइल लेखन, शून्य नेटवर्क इग्रेस, शून्य LLM कॉल।
- **दायरा**: छोटे सार्वजनिक या सिंथेटिक संरचित eval पैक (प्रति JSON अनुशंसित ≤ 1 MB) के लिए निर्मित; लक्ष्य मॉडल नहीं चलाता और न ही फ़ज़ी या LLM-as-judge ग्रेडिंग करता है।
- **परिपक्वता**: सार्वजनिक/सिंथेटिक फ़िक्स्चर पर सत्यापित Alpha स्थिति।

## संगतता

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `>=24.9.0 <25 || >=26.13.1` · Zero runtime dependencies · Last verified on `dsh-v0.4.0-rc.1` (2026-12-24)
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm कुल डाउनलोड: **6,139** (2026-10-31 से 2026-12-21, [आधिकारिक API](https://api.npmjs.org/downloads/point/2026-10-31:2026-12-21/dsh-eval-pack); npm आधिकारिक गणना, CI/मिरर/बॉट सहित)
<!-- /automd:npm-downloads -->

## विस्तार और उन्नत उपयोग

- कैनोनिकल JSON रिपोर्ट बनाने और `samples/quickstart/expected/result.json` से तुलना करने के लिए CI स्क्रिप्ट में `node samples/quickstart/run.mjs --json` चलाएँ।

## सामान्य प्रश्न

- **क्या ऑब्जेक्ट कुंजी का क्रम ग्रेडिंग विफल करता है?** नहीं — ऑब्जेक्ट कुंजियाँ पुनरावर्ती रूप से क्रमबद्ध की जाती हैं, जबकि ऐरे क्रम, संख्यात्मक परिशुद्धता और स्ट्रिंग केस की सख्ती से तुलना होती है।
- **क्या यह परीक्षण के अधीन मॉडल को चलाता है?** नहीं; यह केवल दिए गए JSON आउटपुट को लिंट, ग्रेड और सारांशित करता है।
- **क्या इसके लिए किसी API कुंजी की आवश्यकता है?** नहीं; यह 100% स्थानीय और ऑफ़लाइन चलता है।

## पारिस्थितिकी तंत्र और अंतर-संचालनीयता

`dsh-eval-pack` PerryLink DSH प्लगइन परिवार का हिस्सा है और परीक्षण तथा डेटा-गुणवत्ता प्लगइन के साथ सहजता से जुड़ता है। सभी 99 प्लगइन की सूची के लिए [docs/family.md](docs/family.md) देखें।

## विकास और लाइसेंस

```sh
pnpm install
pnpm run check
```

लाइसेंस: [Apache-2.0](LICENSE).

<!-- automd:footer -->
© PerryLink · [GitHub](https://github.com/PerryLink/dsh-eval-pack) · [Gitee](https://gitee.com/perrylink/dsh-eval-pack) · [npm](https://www.npmjs.com/package/dsh-eval-pack)
<!-- /automd:footer -->
