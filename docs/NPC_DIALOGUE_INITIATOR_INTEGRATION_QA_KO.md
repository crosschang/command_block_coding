# 라이브 Dialogue 버튼 @initiator 통합 후보 — 교육용 멀티플레이 QA

## 1. 상태와 적용 범위

- 기준 Extension: `crosschang/command_block_coding`의 `4973c3e47897ecbcf337f9ebac3c044ad70df4e4` (`pxt.json.version = 0.0.43`).
- 기존 통합 브릿지 0.0.27에 별도 QA 팩 1.0.3에서 검증한 대상 결속/정리 방식 적용. 통합 행동팩 개발 후보 0.0.28은 별도로 설치한다. 행동팩과 그 전용 소스는 이 공개 저장소에 포함하지 않는다.
- 기존 독립 QA의 PASS와 이번 통합 후보의 PASS를 구분한다. 이번 후보의 실제 Education 실행 및 공식 PXT 빌드는 아직 미검증이다.
- 변경은 MakeCode가 작성한 라이브 대화 및 작성된 장면으로 연결하는 NPC 대화 열기의 **버튼 명령**에 한정된다.
- 정적 NPC JSON, 원래 `@initiator`가 포함된 명령, 일반 함수 내보내기, 기존 실행 브릿지 및 Resource PACK 1.0.4 의존성을 유지한다.
- 버튼 명령의 구조화된 AST Selector에서 확인한 독립 `@initiator` 위치만 전달한다. 조건 `@initiator[]`, 불투명 RAW 명령, function/schedule 내부, RawText selector/score 및 OPEN/CLOSE 실행은 이번 범위에 포함하지 않는다. 지원되는 문자열 입력이 Parser를 거쳐 구조화 AST가 되는 경우와 불투명 RAW는 구분한다. tellraw/titleraw의 따옴표 안 RawText `text` 값은 그대로 유지한다.
- 명령 결과 0인 경우 기존 버튼 실행 중지 정책을 유지한다. 조건 거짓과 실행 실패를 혼동하지 않는다.
- 새 전송 형식은 기존 브릿지 0.0.27에서 지원되지 않는다. 기존 명령만 포함된 스냅숏은 기존 문자열 형식을 유지한다.

## 2. 적용 및 준비

1. **CBX QA** 기존 월드, **UsedThis** 기존 MakeCode 프로젝트만 사용한다. 신규/복제 금지.
2. Extension 소스를 최신 커밋으로 반영하고 실제 불러온 커밋을 기록한다. 버전 표기는 0.0.43으로 동일하므로 버전 숫자만으로 업데이트 여부를 판정하지 않는다. 공식 PXT 컴파일과 Blocks↔JavaScript 변환도 점검한다.
3. 행동팩 0.0.28 개발 후보를 별도 제공받아 설치한다. 동일 UUID의 0.0.27 대신 0.0.28 한 개만 활성화한다. 독립 QA 팩 1.0.3은 비활성화한다. 기존 Classroom Dialogue RP 1.0.4 유지. 기존 월드/정의/리소스팩은 제거하지 않는다.
4. `/scriptevent cbxlivedialogue:ping`으로 수신기 `v0.0.28`을 확인한다. 이 응답은 수신기에 대한 확인이지 실행 성공은 아니다.
5. 학생 A/B 및 교사 세 역할, 기존 QA NPC 하나를 준비한다. 교사가 `cbxiqa28` 목표를 생성하고 A/B 점수를 각각 0으로 설정한다. 기존 동명 목표가 있으면 임의 삭제하지 말고 다른 QA 이름으로 통일한다.
6. NPC 하나를 구별하는 QA 전용 태그를 붙인다. EXECUTE의 실행 주체를 바꾸는 데도 그 NPC(또는 하나의 테스트 엔티티)를 사용한다. 아래 명령의 `cbxqa_ctx`는 정확히 하나만 선택해야 한다. 두 학생의 원래 인벤토리/점수/태그는 기록한다.

## 3. 실제 시험

버튼 명령은 커맨드 입력창에 직접 입력해 시험하는 것이 아니라 **DIALOGUE 버튼에 명령 블록을 연결**한다. 아래 문자열은 기대 컴파일 결과를 표시하는 용도다. C자형 `DialogueC.file/scene/button`, 원블록의 구조화된 RUN 값, LANG 정의를 사용한다. 교사는 MakeCode 정의 외부에서 작성 장면에 연결하는 NPC 대화 열기 블록을 사용하고 A/B 두 명을 대상에 넣는다. 별도로 `ResourceFiles.previewLiveDialogue`도 확인한다.

| ID | 케이스 | 기대 결과 및 확인 |
|---|---|---|
| I01 | 한 학생: `scoreboard players add @initiator cbxiqa28 1` | 누른 학생 +1, 다른 학생 0 |
| I02 | A/B 같은 장면, B→A 순서. 1번 버튼 +1, 2번 버튼 `execute as @e[tag=cbxqa_ctx,c=1] run scoreboard players add @initiator cbxiqa28 10` | B가 2번 누르고 A가 1번 누른 뒤 A=1, B=10. 실행 NPC에는 점수 증가 없음. |
| I03 | 순서를 A→B로 변경하고 두 번 반복 | 매번 각자 선택한 효과만 정확히 한 번 적용 |
| I04 | 중첩: `execute as @e[tag=cbxqa_ctx,c=1] run execute if entity @initiator run tag @initiator add cbxiqa28_hit` | 버튼을 선택한 학생만 QA 태그 획득. 명령의 여러 @initiator가 동일 학생을 가리킴 |
| I05 | `give @initiator minecraft:bread 1` 및 기존 일반 버튼 명령 | 누른 학생만 빵 1개. 기존 일반 버튼도 정상 작동 |
| I06 | `tellraw @initiator {"rawtext":[{"text":"한글 @initiator / English / 日本語"}]}` | 해당 학생만 메시지를 받고, 문장 내부 @initiator 문자는 그대로 표시 |
| I07 | A가 취소하거나 닫고 B만 선택 | A에 버튼 효과 없음. B의 명령 정상 |
| I08 | A가 폼을 열린 상태에서 이탈 후 재접속, B가 선택 | A의 오래된 응답에서 명령 실행 없음. B 정상. 전후에 내부 임시 태그 잔류 없음 |
| I09 | 실제 오류/결과 0인 명령 후 +100 버튼 명령 연결 | 기존 보수적 중지 정책 확인. 뒤 명령 실행 안 됨. 오류와 0 결과의 원인은 별도 기록 |
| I10 | 미지원 @initiator 조건 및 불투명 RAW | 잘못된 임의 대상에 적용되지 않음. 거부/검증 경로 기록. 알려진 문법이 AST로 해석되면 별도 사례로 분류 |
| I11 | LANG 한·영·일 및 다음 장면 전환, 기존 C자형/원블록 | 문자·버튼 동작·언어 유지. JS↔Blocks 연결 및 입력값 보존, 정적 NPC JSON 원문 유지 |
| I12 | 일반 Preview의 EXECUTE, scoped query와 기존 function 경로 | 변경 전 기준 동작과 동일. 일반 Preview에는 라이브 @initiator 결속이 전파되지 않음 |
| I13 | 추가 대조: 다른 차원, 동일 표시 이름, 새 장면/재전송 | 상황별 관찰을 기록하고 대표 PASS를 전체 문맥으로 확대하지 않음 |

정리: QA 전용 점수/태그/지급 아이템과 NPC 태그만 복원한다. 기존 사용자 태그를 일괄 삭제하지 않는다. 학생별 버튼 선택 및 효과, 처리 후 임시 태그 잔류 여부(플레이어별 태그 목록 비교), 취소/이탈, 차원, 실제 환경 버전·SHA·영상 시간 등을 기록한다.

## 4. 현재 자동 검사

- 행동팩 전체 JS 문법 검사 및 패키지 ZIP 무결성 PASS.
- 기존 팩 대비 변경 범위: manifest 및 대화/실행 연결부, 전용 모듈 하나. 기존 조회 모듈, function 파일, 리소스 의존성 보존.
- 실제 통합 수신기의 코드 경로를 모의 환경에서 11개 그룹 검사: 일반 실행 가드, 중첩 대상/문장 보존, 잘못된 위치 사전 거부, 0 결과, 예외, 충돌, 실패 시 정리 정보 유지 및 재접속, 시작 시 정리/대상 이탈, B→A 폼 처리, 취소/이탈, 구형 수신기 거부. 모두 PASS. Script API와 실제 command 효과는 모의 객체이며 게임 PASS 아님.
- Extension `node tests/dev/dialogue_initiator_binding_regression.cjs` PASS (Node 24): 실제 AST/컴파일러/대화 스냅숏을 실행하는 2개 그룹. 공식 PXT 도구의 컴파일과 실제 Minecraft 설치/실행은 미검증. Node의 namespace transform 차이를 보완하기 위해 테스트 내에서만 AST namespace를 병합하고, 프로젝트/게임 환경을 모의화한다.
- `pxt.json` 바이트 동일, 버전 변경/릴리즈 없음.
