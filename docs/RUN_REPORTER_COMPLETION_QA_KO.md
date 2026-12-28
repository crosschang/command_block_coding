# RUN 블록 보완 및 이름 선택자 — 정적 검사와 인게임 QA 요청

## 적용 기준

- Extension: `crosschang/command_block_coding`, 기준 커밋 `ce7be3ab209dc3382d84fbc07a9bad8f8863df8d`, `pxt.json.version=0.0.44` 그대로 유지.
- 행동팩: 기존 CBX Bridge v0.0.28 initiator 개발팩 그대로 사용. 행동팩의 소스·리소스·전송 프로토콜은 수정하지 않는다.
- Minecraft Education: 기존 CBX QA 월드와 UsedThis MakeCode 프로젝트. 실제 설치된 게임 버전, 팩 버전, 확장자 커밋(가능하면 SHA)을 먼저 기록한다. 최신 소스 반영 여부를 화면 버전 번호만으로 단정하지 않는다.
- 기존 원본 코드는 사본을 만들거나 백업한 후 QA 전용 임시 채팅 이벤트에서만 테스트한다. 원본 run 이벤트를 훼손하지 않는다.
- 이전 QA의 I01~I04, I08 PASS는 보존한다. I05/I07은 기능 관찰 결과와 팩 버전 독립 확인 여부를 구분한다. I06~I13의 남은 검증은 별도 판정한다.

## 변경 내용

| 블록 | 위치 | 입력 |
|---|---|---|
| RUN TELLRAW | COMMAND > EXECUTE > RUN · 메시지·대화 | 기존 대상 + RawText |
| RUN TITLE | 같은 그룹 | 기존 제목/부제목/액션바, clear, reset, times |
| RUN TITLERAW | 같은 그룹 | 기존 RawText 표시 또는 제목 제어 |
| RUN REPLACEITEM | COMMAND > EXECUTE > RUN · 인벤토리·아이템 | 블록/엔티티 목적지, 아이템, 생략 가능한 처리/개수/data/구성 요소 |

기존 일반 COMMAND 블록의 AST 생성 함수를 공유한다. 기존 ID와 기본 shadow, 선택 인수 생략은 유지한다. 새 값 블록만으로 명령이 실행되지 않는다. 한·영·일 표시/도움말, 기존 C자형 실행 방식은 유지한다. RUN 전용 가시 블록은 소스 기준 80 → 84개이다.

이름 선택자의 일반 텍스트는 필요한 경우 자동으로 인용한다. 예: `CBX QA Initiator` → `@e[name="CBX QA Initiator"]`. 기존에 정상적으로 따옴표를 넣은 이름은 이중 인용하지 않는다. 반전 표시는 따옴표 바깥에 유지한다. 줄바꿈·NUL은 오류로 처리한다. 다른 선택자 조건과 Raw Command 원문은 변경하지 않는다.

## 수행된 소스 검사

- Node 24: `node tests/dev/typed_run_name_regression.cjs` PASS (일반/값 블록 AST 동일성 13개, 중첩 execute 컴파일, 이름 인용/오류/원본 보존, initiator 위치, RUN 소스 목록·KO/JA 자리표시자/도움말 존재).
- `node tests/dev/dialogue_initiator_binding_regression.cjs` PASS (실제 Extension 소스의 명령 컴파일/스냅샷/정적 NPC JSON, 실행부 모의).
- Registry 도움말/라벨 `--check`, B4 생성기 `--check`, 블록 상태 안내 `--check` PASS. 블록 상태 안내 생성기에서 이전에 제거된 지원 여부 문구를 다시 요구하던 불일치 수정. 허용값/예시 정보와 Registry 데이터는 변경하지 않음.
- Registry 도움말 회귀(격리 생성/재생성), Registry 탐색 구조·ID flyout 정적 검사 PASS.
- 공식 PXT 및 TypeScript 도구 미설치, PowerShell 미설치: 전체 타입 검사, 실제 PXT Blockly 도구상자, JS↔Blocks, Core PowerShell 전체 재생성은 미실행. Node transform-types 검사로 공식 PXT 검사를 대체하지 않는다.

## 1단계 — CLI 빌드 및 Core 재생성 점검 (인게임 이전)

최신 커밋을 별도 작업본에서 가져오고 기존 버전과 원본 변경을 확인한다. PowerShell 및 기존 프로젝트의 TypeScript/PXT 도구체인이 설치된 환경에서 실행:

```powershell
pwsh -NoProfile -File ./tools/generate_registry.ps1 -Check -ExpectedVersion 16.0.0
node tools/sync_registry_help.cjs --check
node tools/sync_registry_labels.cjs --check
node tools/sync_block_state_guidance.cjs --check
node tools/generate_b4_registry.cjs --check
node tests/dev/typed_run_name_regression.cjs
node tests/dev/dialogue_initiator_binding_regression.cjs
node tests/dev/command_navigation_regression.cjs
node tests/dev/block_localization_regression.cjs
node tests/dev/education_execute_run_regression.cjs
node tests/dev/registry_label_regression.cjs
```

기존 공식 PXT 컴파일 또는 프로젝트의 기존 MakeCode 빌드 절차로 확장자 전체 컴파일. Core 생성기를 실제로 실행하는 재생성 검사는 원본과 분리된 깨끗한 작업본에서 실행하고 재생성 전후 diff 확인(버전 및 지원 확인 문구가 되살아나지 않는지 포함). 변경이 발생하면 숨기거나 자동 커밋하지 말고 원인 기록. 이 단계 통과 이후 인게임 QA 진행.

## 2단계 — 인게임 QA (사용자 승인 및 준비 후)

### UI와 코드 변환
- QA-R01: 4종 RUN 블록이 지정 그룹에 있는지, 한국어/영어/일본어 각각 도우미·툴팁·인수 이름 표시가 정상인지 확인. 가시 블록 수 84는 PXT 검사와 대조.
- QA-R02: EXECUTE 원블록 RUN 입력 및 DIALOGUE 원블록 버튼 명령 값에 4종을 각각 연결. JS↔Blocks 왕복 변환 후 값·연결·기존 프로젝트 이벤트 보존. 기존 C자형의 일반 COMMAND 블록도 작동 유지.
- QA-R03: REPLACEITEM의 기본 아이템 입력, 목적지 shadow, 접힌 상태의 선택 인수 미출력. 확장 시 handling, count, data, components가 정확한 순서로 출력.

### 실행 결과
- QA-R04: 안전한 시험용 플레이어에게 TELLRAW(일반 RawText와 번역) 및 TITLE/TITLERAW(제목/액션바, clear/reset/times). 실제 채팅/화면과 컴파일 문자열을 기록. 제목 표시 기능은 화면 기록으로 판정.
- QA-R05: 빈 시험용 상자와 비어 있는 시험 플레이어 슬롯 각각에 REPLACEITEM. 기본, destroy/keep, count/data/구성 요소 사례. 기존 아이템이 든 슬롯에 keep의 결과도 확인. 원래 인벤토리/좌표 복원.
- QA-N01: 공백 포함 테스트 이름을 가진 전용 엔티티, 동일/다른 이름 대조 엔티티 생성. 양의 name 필터와 부정 name 필터의 컴파일 문자열 및 실제 대상 확인. 이름 안 따옴표/역슬래시, 한국어/일본어는 게임이 해당 표시 이름 설정을 허용하면 별도 검증. 직접 인용된 기존 입력과 일반 이름도 비교.
- QA-N02: 태그 등 기존 선택자·Raw Command에 영향 없는지 확인. 줄바꿈 포함 이름 입력은 실행되지 않아야 한다.

### 기존 initiator QA 이어서 (두 학생 권장)
- I06: 누락으로 중단됐던 TELLRAW RUN 값으로 재검증. 대상 자리에 쓰인 `@initiator`와 메시지의 글자 그대로인 `@initiator`를 구분한다; 후자를 잘못 치환하지 않는지 확인. `execute as`로 실행 주체가 변해도 버튼을 누른 학생의 대상 바인딩 유지.
- I09: 실패/차단 후 뒤의 +100 명령 미실행과 그 차단 사유를 구분하여 기록.
- I10: 조건이 붙은 initiator 및 Raw Command 등 지원 밖 경로의 안전한 거부·실행 방지(대체 구현으로 확장하지 않는다).
- I11: LANG 번역, NEXT, 한·영·일 및 정적 NPC JSON 결과를 별도 판정.
- I12: Scoped Query/Function 실행 경로의 부족했던 입력과 실제 응답을 준비해 검증. 일반 RUN 추가를 이유로 자동 PASS 처리하지 않는다.
- I13: 다른 차원, 같은 표시 이름, 반복 클릭과 지연 응답; 버튼을 누른 사람 외 점수 변화 없음, 중복 실행 없음, 임시 태그 정리 여부를 별도 확인.

실제 결과는 PASS/MIXED/FAIL/BLOCKED/미검증 중 하나로 기록한다. 확장 반영·문자열 출력·행동팩 수신·실행·대상 효과 각각의 근거를 분리한다. 기존 시험 상태 복원 후 보고만 하며, 행동팩 교체나 릴리즈는 이 QA의 범위가 아니다.
