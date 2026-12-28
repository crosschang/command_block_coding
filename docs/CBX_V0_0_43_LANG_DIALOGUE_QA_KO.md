# CBX v0.0.43 — LANG + DIALOGUE 한·영·일 라이브 미리보기 QA 계획 및 선행 모의 검증

> **상태: 시험 계획 작성 및 전송 데이터 모의 검증 완료. 실제 한·영·일 팝업 결과 미기록.** 이 문서는 실행 결과 보고서가 아니다. 기존 팝업 실증이 확보되면 결과를 별도로 추가한다. [v0.0.43 통합 QA](CBX_V0_0_43_UI_ID_QA_KO.md)의 G06과 연결된다.

작성: 2026-12-28 / [검증 대상 master 490eaf6](https://github.com/crosschang/command_block_coding/commit/490eaf688e313ce6bfee80bafb0debdc9f582b5c)

## 1. 목적 및 준비

기존 Minecraft Education **CBX QA** 월드 / **UsedThis** 프로젝트에서 LANG FILE 정의와 DIALOGUE 장면 정의만으로 한·영·일 NPC 대화 미리보기의 제목, 본문, 버튼 번역을 확인한다. 사용자가 Preview 리소스팩이 이미 적용되었다고 확인했다. 기존 Preview 행동팩의 라이브 요청 수신 경로도 활성화되어 있어야 한다.

- 새 월드·프로젝트 생성, 행동팩·리소스팩 변경/재빌드/재설치 금지.
- 기존 확장 버전 0.0.43 및 실제 반영 커밋, 월드·프로젝트를 기록.
- 기존 코드를 보존하고, 임시 테스트 코드만 추가한다. 같은 언어의 LANG 파일이 이미 있으면 새 LANG FILE을 추가하지 않고 기존 파일 내부에 해당 3개 entry만 추가한다. 동일 locale/file ID/scene tag/key 중복 정의는 오류를 유발한다.
- 코드를 JavaScript에 붙인 뒤 Blocks로 변환한다. LANG FILE 3개(이미 있다면 기존 파일에 병합), DIALOGUE C자형 파일/장면/버튼, RAW TEXT의 translate key, 채팅 이벤트 내의 대화 미리보기 블록을 확인한다.
- LANG/DIALOGUE 정의는 게임 시작 시 한 번 실행되어야 한다. 매 채팅 이벤트마다 반복 정의하지 않는다. 기존 코드의 초기화가 정상적으로 끝난 뒤 채팅 명령을 실행한다.
- **새 장면의 검증은 `ResourceFiles.previewLiveDialogue` (라이브 대화 미리보기)로 한다.** 별도 `openNpcDialogue` 블록은 설치된 NPC 장면을 여는 요청(`cbxnpcconfig:open`)이므로 새 LANG/DIALOGUE 정의의 라이브 전달 검증과 구분한다.
- 명령들은 자동으로 연속 실행하지 않는다. 각각 UI 표시 확인 → 버튼으로 닫기(또는 Esc) → 다음 명령으로 진행.
- 기존 채팅 이벤트와 이름 중복 시 임시 이벤트 이름을 바꾼다. 게임 외 앱이나 파일은 열지 않는다.

## 2. 붙여넣을 MakeCode JavaScript 테스트 코드

기존 전체 프로젝트에 덮어쓰지 않는다. 기존 LANG 파일이 이미 있으면 아래의 언어별 entry 3개씩을 기존 정의에 병합한다. 이 테스트의 DIALOGUE에서는 같은 3개의 번역 키를 사용하며, 버튼 동작은 비워 두어 게임 명령이 실행되지 않도록 했다.

```typescript
LanguageFile.define(ResourceFiles.dialogueLocale(ResourceFiles.DialogueLanguage.Korean), function () {
    LanguageFile.entry("cbxqa43.npc", "마을 안내원")
    LanguageFile.entry("cbxqa43.body", "마을에 오신 것을 환영합니다.")
    LanguageFile.entry("cbxqa43.button", "확인")
})
LanguageFile.define(ResourceFiles.dialogueLocale(ResourceFiles.DialogueLanguage.English), function () {
    LanguageFile.entry("cbxqa43.npc", "Village Guide")
    LanguageFile.entry("cbxqa43.body", "Welcome to the village.")
    LanguageFile.entry("cbxqa43.button", "OK")
})
LanguageFile.define(ResourceFiles.dialogueLocale(ResourceFiles.DialogueLanguage.Japanese), function () {
    LanguageFile.entry("cbxqa43.npc", "村の案内人")
    LanguageFile.entry("cbxqa43.body", "村へようこそ。")
    LanguageFile.entry("cbxqa43.button", "確認")
})
DialogueC.file("qa/cbxqa43_lang", "1.20.80", function () {
    DialogueC.scene("cbxqa43_lang",
        ResourceText.translate("cbxqa43.npc"),
        ResourceText.translate("cbxqa43.body"), function () {
            DialogueC.button(ResourceText.translate("cbxqa43.button"), function () {
            })
        })
})
player.onChat("cbxlangko", function () {
    ResourceFiles.previewLiveDialogue("cbxqa43_lang", ResourceFiles.dialogueLocale(ResourceFiles.DialogueLanguage.Korean))
})
player.onChat("cbxlangen", function () {
    ResourceFiles.previewLiveDialogue("cbxqa43_lang", ResourceFiles.dialogueLocale(ResourceFiles.DialogueLanguage.English))
})
player.onChat("cbxlangja", function () {
    ResourceFiles.previewLiveDialogue("cbxqa43_lang", ResourceFiles.dialogueLocale(ResourceFiles.DialogueLanguage.Japanese))
})
player.onChat("cbxlangsetja", function () {
    ResourceFiles.setPreviewLanguage(ResourceFiles.dialogueLocale(ResourceFiles.DialogueLanguage.Japanese))
})
player.onChat("cbxlangdefault", function () {
    ResourceFiles.previewLiveDialogue("cbxqa43_lang")
})
```

## 3. 실제 블록 조립의 기대 구조

1. LANG FILE — 한국어(ko_KR), 영어(en_US), 일본어(ja_JP) 각각 translation key 3개.
2. DIALOGUE → C자형 → Dialogue JSON file (`qa/cbxqa43_lang`), scene (`cbxqa43_lang`), button.
3. NPC 이름, 본문, 버튼 이름 입력에 RAW TEXT → translate key 각각 연결. plain text 블록으로 대체하면 언어 전환 테스트가 되지 않는다.
4. 플레이어 → 채팅 명령 이벤트: 라이브 미리보기와 언어 드롭다운 연결. `cbxlangdefault`는 언어 선택 인수를 접은 상태. `cbxlangsetja`는 기본 미리보기 언어 설정 블록.
5. JS → Blocks → JS 왕복 후 번역 키, locale, scene tag, 한글·일본어·영문 원문을 비교한다.

## 4. 인게임 QA 실행 순서

| ID | 채팅 명령 | 기대 NPC 이름 | 기대 본문 | 기대 버튼 |
|---|---|---|---|---|
| L01 | `cbxlangko` | 마을 안내원 | 마을에 오신 것을 환영합니다. | 확인 |
| L02 | `cbxlangen` | Village Guide | Welcome to the village. | OK |
| L03 | `cbxlangja` | 村の案内人 | 村へようこそ。 | 確認 |
| L04 | `cbxlangsetja` | 화면이 열리지 않음 | 기본 미리보기 언어만 ja_JP로 변경 | — |
| L05 | `cbxlangdefault` | 村の案内人 | 村へようこそ。 | 確認 |
| L06 | `cbxlangen` | Village Guide | Welcome to the village. | OK |
| L07 | `cbxlangdefault` | 村の案内人 | 村へようこそ。 | 確認 |

L06은 **일회성 명시 언어**가 L04에서 설정한 기본 일본어를 덮어쓰지 않는지 확인하기 위한 것이다. 시험 코드만 실행한 새 런타임이라면 L01 전에 `cbxlangdefault`를 실행하여 초기 기본값 ko_KR도 검사할 수 있다. 기존 프로젝트에서 초기 언어 설정 블록이 실행되었다면 그 설정이 우선이므로 한국어로 고정해서 기대하지 않는다.

각 화면의 제목·본문·버튼과 언어, 실제 팝업 표시 여부를 스크린샷으로 남긴다. 대화 버튼을 누른 뒤 UI 닫기와 다음 언어 미리보기도 기록한다. UI 언어와 대화 텍스트 언어는 독립적이다.

## 5. 판정 및 복원

- PASS: 지정된 세 텍스트가 실제 NPC/미리보기 팝업에 올바른 언어로 표시. L04는 화면을 열지 않고 설정만 변경.
- MIXED: 채팅 로그나 RECEIVED/DISPLAYED만 확인, 실제 팝업 미확인; 제목/본문/버튼 중 일부 번역 누락. 표시 위치/팝업 종류를 구체적으로 기록.
- FAIL: 반영 버전·팩 확인 후 텍스트 불일치, 잘못된 언어/키 표시, 팝업 정상 열기 실패가 재현됨.
- BLOCKED: 팩/전송/버전/무응답/기존 정의 중복 때문에 확인 불가. 무응답을 확정 FAIL로 단정하지 않음.

과거처럼 요청이 겹치면 BEGIN/RECEIVED/REJECTED 또는 CLOSE_CURRENT_FORM이 관찰될 수 있으므로 첫 화면을 반드시 닫고 한 번씩 실행한다. 로그상 전송 승인만으로 실제 UI PASS를 기록하지 않는다.

| ID | 판정 | 실제 제목/본문/버튼 | 화면/로그 증거 | 비고 |
|---|---|---|---|---|
| L01 | 미검증 | | | |
| L02 | 미검증 | | | |
| L03 | 미검증 | | | |
| L04 | 미검증 | | | |
| L05 | 미검증 | | | |
| L06 | 미검증 | | | |
| L07 | 미검증 | | | |

테스트 완료 후 테스트 파일/장면, 9개 번역 entry 및 5개 임시 채팅 이벤트만 제거한다. 기존 LANG FILE/장면/이벤트를 삭제하지 않는다. 기존 프로젝트 원본 코드를 복원하여 다시 시작하고 원래 미리보기 언어 설정도 복원한다. 게임 팩·월드 상태는 변경하지 않는다.

## 6. 선행 검증 결과 및 한계

최신 master 소스의 실제 Resource AST, Validator, Codec, DialogueC, LanguageFile, Preview sender를 Node VM에서 실행하고 player.execute와 onChat만 모의 처리했다. 3개 언어 각각 title/body/button의 translate key 및 해당 번역값, 초기 기본 한국어, 기본 일본어 변경, 일회성 영어 지정 후 기본 일본어 보존까지 7개 전송 데이터 검사가 통과했다. 문자 인코딩된 scriptevent 조각을 다시 JSON으로 복원하여 값과 locale을 대조했다.

공식 PXT 전체 컴파일이나 실제 Minecraft의 Preview 팩 수신·렌더링을 이 추가 테스트 코드로 재실행한 것은 아니다. **실제 팝업 QA는 전 항목 미검증**이다.

근거: [live preview sender](https://github.com/crosschang/command_block_coding/blob/490eaf688e313ce6bfee80bafb0debdc9f582b5c/src/preview/resource_dialogue_preview.ts), [LANG / ResourceText blocks](https://github.com/crosschang/command_block_coding/blob/490eaf688e313ce6bfee80bafb0debdc9f582b5c/src/blocks/resource_blocks.ts), [DIALOGUE C자형](https://github.com/crosschang/command_block_coding/blob/490eaf688e313ce6bfee80bafb0debdc9f582b5c/src/blocks/dialogue_shape_namespaces.ts), [기존 언어 회귀 검사](https://github.com/crosschang/command_block_coding/blob/490eaf688e313ce6bfee80bafb0debdc9f582b5c/tests/dev/dialogue_navigation_regression.cjs).
