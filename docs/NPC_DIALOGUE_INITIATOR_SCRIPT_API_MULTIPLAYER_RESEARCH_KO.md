# NPC Dialogue / 라이브 대화 @initiator 처리 및 멀티플레이 연구 — 2026-12-28

## 0. 상태와 범위

- **RESEARCH / QA 대기. 정식 기능 구현 및 Education 신규 실게임 검증 전.**
- 프로젝트: `crosschang/command_block_coding` / Extension `0.0.43`, 검토한 소스 `490eaf688e313ce6bfee80bafb0debdc9f582b5c`, QA 기록 커밋 `3f66652f048925144d08bc344fd4734923ce5b85`.
- 사용자 보고 Education 26.34, MakeCode 엔진 13.2.21 / Minecraft target 2.2.14. 정확한 클라이언트 빌드·활성 팩·스크립트 모듈 버전은 다음 실제 QA에서 별도 확인한다. 공식 Bedrock API 문서를 Education의 실게임 PASS로 해석하지 않는다.
- 목표: MakeCode에서 작성한 DIALOGUE 및 LANG을 라이브 대화와 NPC 대화 열기에 연계하고, **실제로 버튼을 선택한 플레이어를 상호작용자(@initiator)로 지정**한다. 교사가 여러 학생에게 같은 장면을 열어주거나 같은 NPC에 여러 학생이 접근해도 대상이 섞이지 않아야 한다.
- 기존 [Selector·RawText 호환성 근거](NPC_DIALOGUE_SELECTOR_RAWTEXT_EVIDENCE_2026-11-20_KO.md), [정적/동적 경계](DIALOGUE_STATIC_DYNAMIC_RUNTIME_BOUNDARY_2026-11-20_KO.md), [교육용 EXECUTE RUN 근거](EDUCATION_EXECUTE_RUN_EVIDENCE_KO.md), [v0.0.43 통합 QA](CBX_V0_0_43_UI_ID_QA_KO.md), [한영일 대화 QA 계획](CBX_V0_0_43_LANG_DIALOGUE_QA_KO.md)을 보존한다.
- 기존 v0.0.43 대표 인게임 QA와 별개다. 한영일 실제 팝업 결과는 현재 원장에 미기록. 이 연구에서는 새 행동팩·Extension 구현, 게시, 릴리즈, 실제 게임 실행을 하지 않았다. QA용 팩 및 행동팩 원본은 공개 저장소에 포함하지 않는다.

## 1. 기존 실게임 근거와 제한

| 경로 | 증거와 판정 |
| --- | --- |
| 실제 NPC의 직접 `@initiator` | 과거 사용자 월드에서 해당 플레이어에게 직접 태그를 부여하는 정의·우회 사용 기록. 모든 명령에서의 성공은 아님. |
| NPC 문맥의 `execute if entity @s[tag=computer1] run say ...` | 2026-05 사용자 실게임 기록 PASS. NPC 조건 검사와 메시지 출력에 국한. |
| 같은 조건의 `execute ... run tag @initiator add examination_1` | 해당 과거 시험 FAIL. 태그가 등록되지 않았다. 원인·최신 Education에서의 재현은 미확정. |
| `execute as @initiator at @s run agent interact forward` | 2026-12-16 Education 1.26.32, QA-09-005 PASS. 실제 NPC 버튼에서 레버·램프 켜짐. NPC 단독 AGENT 호출은 FAIL. 위 중첩 FAIL과 다른 경로이므로 둘 다 보존. |
| `@initiator[tag=...]` 등 조건 | 직접 실게임 증거 없음. 현재 typed AST Validator에서 조건 사용 차단, Dialogue 리소스 Validator에서 미검증 경고. 필터 삭제나 일반화 금지. |
| RawText 본문 selector/score 표시 | 과거 불안정·미확인 기록. 대상 명령 실행과 별개. 이번 연구의 1차 범위 밖. |

기존 리터러시 맵의 공용 태그와 거리 기반 대상 재선택은 동시 학생의 대상이 섞일 수 있다. 해당 구현을 멀티플레이 안전 기준으로 재사용하지 않는다.

## 2. 공식 Script API 근거: 두 종류의 대화 구분

| 구분 | 신뢰할 플레이어 식별 원천 | 주의 |
| --- | --- | --- |
| 바닐라 실제 NPC 버튼의 `/scriptevent` | `ScriptEventCommandMessageAfterEvent.initiator?: Entity`: NPC 대화를 시작한 엔티티. 반드시 유효한 플레이어인지 확인. | `sourceEntity`는 이벤트를 발생시킨 엔티티(예: NPC)일 수 있다. 선택자를 문자 그대로 Script API에서 전역 지원한다는 의미가 아님. |
| Script API 라이브 대화 폼 | `ActionFormData.show(player)`에 전달한 특정 Player 객체/고유 ID. 응답의 selection/canceled는 그 폼에 해당. | 폼 응답 자체에 native NPC의 initiator 속성이 자동으로 생성되는 것은 아니다. 실제 받은 플레이어를 응답 처리 시 캡처한다. |
| MakeCode에서 대화를 보내는 교사/플레이어 | 요청 발신자 | 폼을 받은 학생과 동일하다고 가정하지 않는다. 임의 메시지 내 플레이어 ID를 신뢰하지 않는다. |

공식 API는 엔티티의 고유 `id`, `isValid`, 동기식 `runCommand`, `addTag`/`removeTag`를 제공한다. 플레이어 이탈 이벤트의 ID로 세션 정리를 설계할 수 있다. ID 문자열을 파싱하거나 이름·거리로 대상을 추정하지 않는다. 실제 Edition/버전/모듈 조합의 지원은 I01 및 후속 QA에서 확인한다.

### Microsoft 공식 출처 (2026-12-28 조사)

1. [ScriptEventCommandMessageAfterEvent — initiator, sourceEntity](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/scripteventcommandmessageafterevent?view=minecraft-bedrock-stable)
2. [ScriptEventCommandMessageAfterEventSignal — subscribe](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/scripteventcommandmessageaftereventsignal?view=minecraft-bedrock-stable)
3. [ActionFormData — show(player)](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server-ui/actionformdata?view=minecraft-bedrock-stable)
4. [ActionFormResponse](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server-ui/actionformresponse?view=minecraft-bedrock-stable), [FormResponse](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server-ui/formresponse?view=minecraft-bedrock-stable)
5. [Target Selectors — @initiator, @s, @a](https://learn.microsoft.com/en-us/minecraft/creator/documents/targetselectors?view=minecraft-bedrock-stable)
6. [Entity — id, isValid, addTag/removeTag, runCommand](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/entity?view=minecraft-bedrock-stable)
7. [Building Multiplayer-Aware Scripts](https://learn.microsoft.com/en-us/minecraft/creator/documents/scripting/multiplayer-scripts?view=minecraft-bedrock-stable)
8. [NPC Dialogue](https://learn.microsoft.com/en-us/minecraft/creator/documents/npcdialogue?view=minecraft-bedrock-stable), [Script API versioning](https://learn.microsoft.com/en-us/minecraft/creator/documents/scripting/versioning)

## 3. 현재 소스 감사

### 공개 Extension (확인한 기준 소스, 링크는 고정 커밋)

- [Selector AST](https://github.com/crosschang/command_block_coding/blob/490eaf688e313ce6bfee80bafb0debdc9f582b5c/src/ast/selector.ts): Initiator 선택자 종류 및 원래 명령 토큰을 유지.
- [Core Validator](https://github.com/crosschang/command_block_coding/blob/490eaf688e313ce6bfee80bafb0debdc9f582b5c/src/validator/validator.ts): typed @initiator의 일반 필터/scores/hasItems 조건은 SELECTOR_INITIATOR_CONDITION 오류. 현재 정책을 이번 연구에서 해제하지 않는다.
- [Resource Validator](https://github.com/crosschang/command_block_coding/blob/490eaf688e313ce6bfee80bafb0debdc9f582b5c/src/project/resource_validator.ts): 조건 결합, 중첩 execute에 기존 경고. 경고는 실제 실패 확정이 아니다.
- [라이브 대화 전송기](https://github.com/crosschang/command_block_coding/blob/490eaf688e313ce6bfee80bafb0debdc9f582b5c/src/preview/resource_dialogue_preview.ts): 장면, 선택된 언어 및 영어 폴백 번역, 버튼과 기존 Compiler의 명령 문자열, 다음 장면을 전송; 연결된 대화는 NPC·수신 대상도 전달한다. 정의와 일치하는 OPEN을 라이브 경로로 처리할 수 있지만 일반 설치 장면 호출 API와 동일시하지 않는다. 현재 snapshot은 on_open/on_close 명령의 라이브 실행까지 제공하지 않는다. 기존 제한 검사 유지 필요.
- `ResourceFiles.previewLiveDialogue`는 새 DIALOGUE/LANG 스냅샷 전달, 별도 `openNpcDialogue`는 설치된 NPC 장면 요청이라는 기존 구분을 보존한다.

### 별도 보관된 행동팩 소스 (감사 결과만 공개)

사용자가 승인한 비공개 보관본의 2026-12-22 기준 커밋 `e9362de42c87b3e6779ccac2068c06428f6a23db`를 조사했다. 당시 확인된 라이브 대화 수신기와 통합 실행 브릿지의 역할은 다음과 같다. **소스 원문·빌드 스크립트·리소스·팩 파일 자체는 이 저장소에 포함하지 않는다.** 현재 실제 활성 팩과 일치하는지는 독립 확인하지 않았으며, 검증 담당자는 승인된 별도 사본을 받아 SHA/manifest를 대조한다.

- 수신기: 폼 수신자별 player.id로 대화 활성 상태와 응답을 구분, 응답이 도착했을 때 현재 요청·유효성·선택 인덱스 확인, 취소/이탈 처리. 교사가 여러 수신자를 지정해도 현재 버튼 실행에 전달되는 Player는 해당 폼 수신자다.
- 연결형 대화: 현재 확인한 소스는 NPC 표시명은 요청에 보존하지만 실행 시 실제 NPC 엔티티 ID를 보존하지 않는 구조. 라이브 폼 자체가 NPC 문맥을 자동 생성한다고 볼 수 없다.
- 버튼 실행기: 기존 일반 명령 검증이 `@initiator` 문자열을 거부한다. 따라서 최근 수신자 관리가 갖춰져 있어도 이 선택자를 현재 지원한다고 해석하지 않는다. 일반 명령의 제한을 전역 해제하지 않는다.
- 기존 조회 경로에는 일시적 대상 마킹과 해제의 선례가 있다. 이를 설계 참고로 삼되 그대로 멀티플레이 안전 구현으로 간주하지 않는다.

## 4. 이미 수행한 검증 (2026-12-28, 모의 환경)

위 승인된 실제 수신기와 기존 명령 검증 부분을 Node VM에서 로드해 시스템 타이머, Script API 이벤트, 폼 응답, 월드 및 게임 명령 실행을 모의 대체했다. 한 교사의 요청으로 A·B에게 폼을 보내고 순서 및 취소·이탈을 변화시켰다. 게임 명령 자체 실행은 모의 기록이므로 실제 클라이언트 결과가 아니다.

| ID | 관찰/단언 | 판정 |
| --- | --- | --- |
| M01 | HOST가 A·B에게 동일한 요청, B 먼저 응답 후 A. 버튼 실행 함수 호출 대상 B→A 순서 일치. | PASS (mock) |
| M02 | A 취소, B 선택. B의 버튼 호출만 기록됨. | PASS (mock) |
| M03 | A 이탈 처리 후 늦은 응답, B 선택. A는 무시, B만 실행 요청. | PASS (mock) |
| M04 | 기존 실행기에 `tag @initiator add qa_i` 전달. 명령 실행 없이 COMMAND_LINE_INVALID 관찰. | PASS (기존 차단 재현; 기능 지원은 아님) |
| M05 | 기존 명령 검증이 `say literal @initiator` 텍스트도 거부하는 것을 확인. | PASS (기존 제한 재현; 새 문법 인식 구현 아님) |

위 테스트에서 새 @initiator 매핑/임시 태그/실제 NPC Script 이벤트는 시험하지 않았다. 모의 스크립트는 행동팩 소스를 읽기 위한 일회성 시험이었고, 정식 회귀 파일이나 새 팩을 배포하지 않았다. 독립 검증자는 승인된 행동팩 소스와 동일한 대조 시나리오를 재실행하고 결과를 보존한다.

## 5. 권장 설계 후보 — 구현 전

### 5.1 실행 문맥 (서버가 확인한 데이터)

| 구분 | 보존해야 할 정보 |
| --- | --- |
| 요청 | 발신자 ID, 월드/실행 세션, request ID, 장면 ID, 언어 및 승인된 장면 스냅샷 |
| 수신자 | 실제 수신·선택 플레이어 ID (initiator), 해당 수신자 고유 활성 폼 세션 및 버튼 선택 일회성 식별자 |
| NPC | 연결형 대화의 실제 NPC 엔티티 ID 또는 native 이벤트의 실제 sourceEntity. 일반 폼은 NPC 없음으로 분리. |
| 실행 | 실행 주체/차원/좌표, 권한, 유효성, 버튼 선택 인덱스, 상태(대기→응답→실행→완료/폐기) |

동일 요청을 여러 플레이어에게 보낼 때 공유 불변 스냅샷은 가능하지만 활성 상태·선택 식별자는 **플레이어별**로 관리한다. request ID가 같아도 발신자/수신자/활성 세션이 다르면 별개로 본다. 현재 세션이 교체됨, 취소, UserBusy 재시도, 잘못된 선택, 늦은 응답, 접속 종료/재접속은 중복 실행 없이 처리한다. 메시지에 쓰인 이름·ID만으로 권한 부여하거나 타 플레이어를 사칭할 수 없게 한다.

### 5.2 @s 일괄 치환은 금지

`@s`는 execute as 등에서 실행 주체가 바뀐다. `@initiator`는 최초 상호작용자를 계속 가리켜야 한다. 예를 들어 QA의 태그가 붙은 테스트 갑옷 거치대를 실행 주체로 만든 다음에도 상호작용자 A에게만 태그가 부여되어야 한다.

~~~mcfunction
execute as @e[type=armor_stand,tag=cbxqa_actor,c=1] run tag @initiator add cbxqa_nested
~~~

위 입력은 검증 시 사용할 원본 후보이고, 현재 라이브 Preview에서 지원된다는 뜻이 아니다. @p, @r, @a(조건 없는 전체 선택), 이름, 거리 기반 재선택으로 대체하지 않는다.

### 5.3 선택자 인식 기반 임시 대상 결속 (후보)

- AST를 명령 의미의 원본으로 유지. 일반 실제 NPC Dialogue JSON과 .mcfunction 내보내기는 **원래 @initiator/원문**을 보존한다. 바닐라 문맥 밖의 @initiator 유효성을 자동 확정하지 않는다.
- 라이브 버튼 실행 직전에 실행 전용 Resolver(선택자를 실제 수신자에 결속시키는 실행 어댑터)를 둔다. 기존 AST/Validator/Compiler 사용 및 Preview 전용 실행 메타데이터 또는 선택자 위치 인식 구조를 검토한다. 현재 수신기는 명령 문자열을 받으므로 전역 문자열 치환·단순 정규식 치환은 피한다.
- 실제 수신자가 유효하고 온라인인지 확인한 뒤, 실행 한 건에만 예약된 고유 임시 마커를 부여한다. 모든 온라인 플레이어에서 마커 대상이 정확히 한 명이고 ID가 해당 수신자인지 확인하고, 해당 선택자 자리만 예를 들어 `@a[tag=cbx_i_<unique>]`로 결속하는 방법을 시험한다. 고유 토큰은 실제 구현 후보이며 고정 공용 태그를 쓰지 않는다.
- 명령 실행 중에는 태그를 붙인 채 비동기 대기하지 않고 기존 동기 실행 경로를 이용한다. 실행 직후/오류/0 결과에도 보장된 정리 단계에서 해제하고 잔존을 확인한다. 이미 존재하는 태그·충돌·정리 실패면 명령을 안전하게 중단/기록한다. 재접속/팩 재활성화 시 예약 네임스페이스의 자기 소유 잔여 마커만 구별하여 정리하는 전략이 필요하다. 사용자의 일반 태그를 일괄 삭제하지 않는다.
- `execute as/at` 이후에도 원래 상호작용자를 유지하는지, 다른 차원 및 명령별 선택자 평가가 같은지 Education에서 직접 검증한다. Player-only `@a`와 마커 사용이 모든 문맥에서 동치라고 미리 확정하지 않는다.
- 명령 타깃 위치와 순수 문자열/RawText JSON의 text, 인용 문자열, 이름 등을 구분한다. 예를 들어 `tellraw @initiator {"rawtext":[{"text":"@initiator"}]}`의 text는 변환하지 않는다. RawText selector 컴포넌트, Raw Command, 함수·스케줄처럼 지연되거나 내부에 숨은 선택자는 별도 지원 범위를 정의하기 전 조용히 변경하거나 임시 태그를 전달하지 않는다. 지원하지 않는 형태는 실패 사유를 명시한다.
- 기존 `@initiator[]` 제한 및 NPC RAWTEXT 제약은 본 연구에서 완화하지 않는다. 정상적인 일반 bridge/권한·명령 제한을 유지하고, 승인 없이 임의 명령 실행 또는 학생 권한 상승을 허용하지 않는다.
- 라이브 Preview의 기존 `@s`는 플레이어 실행 문맥이다. 실제 NPC의 `@s`는 NPC일 수 있으므로 동일 의미라고 보지 않는다. 1차는 라이브 @initiator만 분리하여 검증, NPC 자체를 실행 주체로 삼는 후보는 별도 설계와 권한·차원 QA를 거친다. NPC가 없어진 상황에서 NPC 문맥이 필요한 명령을 아무 플레이어로 대체하지 않는다.

### 5.4 실제 NPC에서 시작하는 라이브 대화 연계

실제 NPC의 단일 고정 버튼에서 승인된 scene ID의 Script 이벤트를 호출하는 방향을 별도 시험한다. 이벤트의 실제 initiator 및 NPC source를 서버에서 확인하고, 해당 플레이어 세션의 허용된 scene만 연다. 외부 채팅·커맨드 블록 이벤트는 native NPC initiator로 잘못 받아들이지 않으며, 허용되지 않은 발신자/임의 scene/명령 문자열을 거부한다. native NPC 케이스와 MakeCode 송신 케이스를 하나의 신뢰 모델로 합치지 않는다.

한 번 설치한 검증된 행동팩으로 수업 중 새 DIALOGUE/LANG 스냅샷을 전달하는 것이 목표다. 정적 리소스 JSON과 .lang을 게임 안에서 직접 쓴다는 뜻이 아니고, 최초 팩 및 고정 NPC 버튼 준비조차 필요 없다는 뜻도 아니다. 온오픈/온클로즈·버튼 URL 및 native UI의 모든 특성 재현은 별도 범위다.

## 6. 독립 QA 요청 — 수행 순서 및 기준

기존 CBX QA 월드 / UsedThis 프로젝트만 사용한다. 사용자의 별도 승인과 기존 상태 원복 기준 확보가 우선이며, 멀티플레이 시험은 테스트에 동의한 실제 참가자 두 명 이상으로 진행한다. 기존 QA 팩으로 필요한 이벤트 수신/기능이 없으면 BLOCKED로 남긴다. 신규 시험용 행동팩이 필요하면 별도 설치 가능한 .mcpack으로만 제공하고 사용자 승인 후 기존 월드에서 검증한다. 생산 팩·Extension을 이번 문서에 맞춰 무단 변경하지 않는다. 테스트용 태그/엔티티/버튼/장면 외 월드나 인벤토리를 변경하지 않는다. 서버 역할·권한에 따라 결과를 분리한다.

### 6.1 1차: native NPC 이벤트 관찰 (기능 구현 전 우선)

NPC에 다음 **후보** 테스트 버튼을 하나 준비한다. 이 네임스페이스 수신기는 현재 기본 제공 기능이라고 가정하지 말고, 승인된 시험 환경의 관찰 전용 리스너와 이벤트 ID가 준비되었는지 먼저 확인한다.

~~~mcfunction
scriptevent cbxqa:initiator probe
~~~

리스너는 승인된 이벤트 ID만 관찰하고 initiator 존재 여부, player type, sourceEntity 종류, sourceType, 실제 수신자와 현재 연결 상태를 대조한다. 초기 시험에서는 명령 실행·태그·권한을 변경하지 않는다. 테스트 로그에는 가명 A/B와 NPC N1/N2로 표시하고 고유 ID의 대조 일치 여부만 남긴다.

| ID | 절차 | 기대 / PASS 조건 |
| --- | --- | --- |
| I01 | A 한 명이 실제 NPC N1 버튼 선택 | event.initiator가 A인 유효 Player, sourceEntity가 N1인지 별도 확인. 이벤트 수신·두 속성의 실제 존재를 기록. |
| I02 | B가 N1 버튼 선택, A는 근처에 존재 | initiator B. 가장 가까운 A나 NPC 자체를 대상으로 잘못 판단하지 않음. |
| I03 | A/B가 같은 N1에 동시에 상호작용하고 반대 순서로 버튼 선택 | 각각 실제 선택자와 일치. 순서·중복·교차 수신 여부 기록. NPC UI가 동시 열기를 허용하지 않으면 BLOCKED/관찰 범위 명시. |
| I04 | 같은 이벤트를 일반 채팅 또는 커맨드 블록의 허용된 시험에서 호출 | native NPC initiator 출처와 구분. 누락/잘못된 source를 안전하게 거부. |
| I05 | NPC 직접 `tag @initiator add cbxqa_direct`와 execute 중첩 태그를 별도 실행 | A/B 각각 대상 상태 확인. 두 실행의 결과를 별도로 판정하고 과거 PASS/FAIL의 최신 재현 여부 기록. |

### 6.2 2차: 라이브 폼·매핑 후보의 기능 검증

**후보 구현 이후에만** 다음 시험을 진행한다. 현재 기존 거부는 알려진 상태이며 후보 작동 PASS로 재기록하지 않는다. 텍스트/태그는 시험용이며 시작 전 동일 태그가 없음을 확인한다.

| ID | 절차 | 기대 / PASS 조건 |
| --- | --- | --- |
| P01 | 기존 v0.0.43 라이브 대화에서 A의 버튼에 `tag @initiator add cbxqa_direct` | 현재 차단/전송 결과를 기준선으로 기록. 실게임 FAIL 또는 지원을 사전 확정하지 않음. |
| P02 | 후보에서 A 단독으로 같은 버튼 실행 | 실제 A만 태그를 받고, 마커 정리 확인. 다른 플레이어·NPC·교사에게 태그 없음. |
| P03 | 교사가 A·B에게 동일 장면을 열고 B→A 순서로 다른 버튼 선택 | B에게 B의 선택 결과, A에게 A의 선택 결과만. 교사에게 누출 없음. |
| P04 | 같은 NPC / 서로 다른 NPC·다른 장면/언어로 각각 동시 응답 | 세션 및 연결 NPC 식별·번역 분리. 네이티브 NPC 컨텍스트와 폼 구분. 예상 언어, 장면, 선택자 결과 대조. |
| P05 | A 대화 취소 또는 UserBusy, B 정상 선택; A 이후 재시도 | 취소/실패에서 명령 미실행, B 영향 없음. 유효 응답만 1회. |
| P06 | A 접속 종료 후 늦은 응답 또는 재접속, B 진행 | 오래된 세션 폐기, 타인에게 대체 실행하지 않음. 연결 전후 마커 정리 확인. |
| P07 | 같은 요청 ID 충돌/중복, 중복 응답, 다음 장면 재개 | 플레이어별 상태 분리; 한 선택당 한 실행. 새 장면은 새 선택 식별자. |
| P08 | `execute as @e[type=armor_stand,tag=cbxqa_actor,c=1] run tag @initiator add cbxqa_nested` | 테스트 갑옷 거치대가 실행 주체여도 실제 대화 선택 플레이어만 태그. 별도 @s 대조에서는 거치대만 태그. |
| P09 | `execute as @initiator at @s run tag @s add cbxqa_as`, 그리고 조건이 거짓인 RUN | 실제 플레이어 문맥 확인, 거짓 조건은 태그 미부여. successCount=0과 명령 오류를 구별. |
| P10 | `tellraw @initiator {"rawtext":[{"text":"@initiator"}]}` 및 다른 인용 문자열 | 선택자 위치만 결속되고 text literal은 변조되지 않음. 명령 생성/실행/표시 구분. |
| P11 | 후보 어댑터에서 의도적인 태그 충돌, 명령 오류, 취소/종료 | 충돌 시 임의 대상 실행 금지; 마커 해제 및 재접속/재로드 후 잔존 정리. 사용자의 태그를 삭제하지 않음. |
| P12 | A·B가 서로 다른 차원에 있거나 실행 중 NPC가 사라짐 | 정확한 대상을 확인하거나 안전 중단. 차원/실행 주체에 따른 의도치 않은 대상 없음. NPC 문맥 필요 여부 분리. |
| P13 | 일반 비대화 브릿지에 @initiator 사용, @initiator[] 및 Raw Command 경계, 미승인 scene/발신자/메시지 | 기존 일반 제한·권한과 필터 보존, 미지원 형태 명시. 일반 태그/정상 명령·AST 내보내기 회귀 없음. |
| P14 | 동시 2명→가능한 수업 규모(예: 최대 15명)의 반복·동일 장면/다른 장면 | 실제 참가자 수, 클릭 횟수와 결과, 순서, 오류, 지연, 태그 잔류를 기록. 대상 혼합 및 중복 0. 모의 15명으로 실제 15명 PASS를 대체하지 않음. |

실제로 존재하는 신규 블록/API/리스너가 확인되기 전에는 이 표의 입력을 임의로 실행하거나 생산 월드에 적용하지 않는다. 명령 문자열 확인 불가 시 그 범위를 미검증으로 남긴다. @initiator 조건 사용 여부 및 RawText 렌더링의 지원 범위는 I05/P13과 별도로 필요 시 확장한다.

## 7. 독립 검증 결과 보고 양식

| 항목 | 기록 |
| --- | --- |
| 날짜 / OS / Edition 및 전체 빌드 | |
| Extension 버전 / Git SHA (독립 확인 여부) | |
| 활성 행동팩·리소스팩 / 서버·UI 모듈 버전 / manifest 식별 | |
| 기존 CBX QA / UsedThis 확인 / 역할 및 참가자 수 | |
| native NPC 이벤트 리스너 또는 라이브 후보 빌드의 출처 | |
| 실제 명령 문자열·이벤트·세션·로그 확인 가능 여부 | |
| 기존 코드·시험 상태 원복 | |

| QA ID | 판정 (PASS / FAIL / MIXED / BLOCKED / 미검증) | 실제 관찰·근거(가명, 입출력, 로그, 사진) | 원복/잔여 태그 |
| --- | --- | --- | --- |
| I01–I05 | 미검증 | | |
| P01–P14 | 미검증 | | |

각 하위 ID를 개별 보고한다. 전송 수신, 버튼 응답, 명령 실행 결과, 실제 플레이어 상태를 분리한다. 무응답·응답 지연만으로 즉시 FAIL을 선언하지 않는다. 기존 기록 재분석, 공식 API 근거, 모의 PASS, 실제 Education PASS를 서로 대체하지 않는다.

## 8. 다음 개발·출하 게이트

1. I01–I05의 독립 관찰 기록 및 현재 팩 식별부터 확보. Education에서 NPC 이벤트 initiator 지원 여부가 확실해질 때까지 native 경로의 완료로 기록하지 않는다.
2. 기존 승인된 수신기 기반의 소규모 실행 Resolver 시험 후보 설계. 기존 권한/제한 유지, 새 AST 연계 필요 여부와 멀티플레이 격리, 정리 실패 처리 설계.
3. P01–P13 실제 두 플레이어 검증 및 소스 회귀. native/폼/설치 장면·LANG 통합을 각각 분리.
4. P14 실수업 규모 검증 후 정식 통합 여부 결정. 기존 LANG/DIALOGUE 한영일 결과 및 실패/미검증을 보존하고 NPC 대화 열기 연계 시 별도 테스트한다.
5. PXT 버전은 사용자 관리. Extension과 행동팩의 버전·배포 분리. 새 행동팩과 전용 소스는 GitHub에 커밋하지 않고 설치 가능한 .mcpack을 별도 제공한다. 실게임 QA 준비 단계에서 사용자에게 알린다.

**이번 커밋은 연구 문서만 추가한다.** Core/AST/블록/Validator/Compiler/행동팩 및 릴리즈에는 변경이 없으며, 제안 구현은 다른 검증 담당자가 먼저 근거를 확인할 수 있도록 명시적으로 대기 상태로 둔다.
