# CBX v0.0.43 — MakeCode UI·공통 ID·현지화 통합 QA

## 결과 원장 안내 (2026-12-28)

- 기준: 확장 master `490eaf688e313ce6bfee80bafb0debdc9f582b5c`, 실제 pxt.json.version 0.0.43.
- 사용자 전달 QA 보고서 `CBX-v0.0.43-MakeCode-UI-ID--QA-.md` (2026-12-28, 원본 보관 커밋 `23fe78748c3d68e99c78c47611da48baf46cd9de`)의 요청서와 관찰 결과를 보존한다. 시험 플레이어 표시명은 일반화했다.
- 게임 내 확장 0.0.43, MakeCode 13.2.21 / target 2.2.14 확인, 게임 내 적용 SHA 독립 확인 없음. Education 26.34는 이전 사용자 보고 기준이며 이 보고서의 실제 전체 빌드 문자열은 미확인.
- 아래 1~6절은 **당시 요청서와 미검증 템플릿**이다. 최신 실제 관찰은 7절의 후속 결과를 우선한다. 초기 관찰표에서 G01–G07 미검증으로 적힌 것은 실행 전의 기록이다.
- 대표 인게임 G01·G02·G03·G04·G05·G07의 확인 범위는 PASS. G07은 아이템 data 덮어쓰기 및 경고 확인, 이 버전의 블록 상태 충돌 경고 전수 검증 아님. G06 라이브 대화의 실제 한·영·일 팝업 결과는 미기록.
- 일부 UI 항목은 MIXED, S04/S05/S11은 미완료 또는 미검증. 실제 사이트 별도 QA 및 모든 UI 언어, 레이블, 도움말, 속도, 소켓, 레거시 블록의 전수 확인을 PASS로 판정하지 않는다.
- S13: 사용자가 시험 이벤트를 유지하도록 요청했으므로 UsedThis의 일부 QA 코드 유지. 시험 아이템과 시험 위치 정리 확인. 원본 프로젝트 전체의 바이트 단위 대조는 미수행.
- S01의 요청서상 COMMAND 공개 410개와 기존 [정적 분류 기록](REGISTRY_BLOCK_HELP_BACKLOG_KO.md)의 411개 수치는 다르다. 이번 실제 화면에서 전수 계수하지 않았으므로 실게임 계수 PASS로 해석하지 않는다.
- [v0.0.42 블록→아이템 QA](CBX_V0_0_42_BLOCK_ITEM_CONVERSION_QA_KO.md), [LANG·DIALOGUE 한영일 별도 QA 계획 및 선행 모의 검증](CBX_V0_0_43_LANG_DIALOGUE_QA_KO.md), [교육용 EXECUTE RUN QA](EDUCATION_EXECUTE_RUN_EVIDENCE_KO.md)와 함께 참고한다.

---

- 작성일: 2026-12-28 (KST)
- 프로젝트: Minecraft Education `command_block_coding`
- 저장소: [crosschang/command_block_coding](https://github.com/crosschang/command_block_coding)
- **최신 master 확인:** [490eaf688e313ce6bfee80bafb0debdc9f582b5c](https://github.com/crosschang/command_block_coding/commit/490eaf688e313ce6bfee80bafb0debdc9f582b5c), 실제 `pxt.json.version = 0.0.43`
- 선행 PowerShell 검사 기록: [43157686f51c58487b1e7da063afb8ae70e37161](https://github.com/crosschang/command_block_coding/commit/43157686f51c58487b1e7da063afb8ae70e37161)
- 대상: MakeCode 사이트에서 먼저 확인 → 필요 시 Minecraft Education 기존 **CBX QA** 월드 / **UsedThis** 프로젝트에서만 추가 확인
- 본 문서는 **QA 요청서**다. 결과 칸은 실행 전 모두 미검증이며, 실게임 PASS를 사전 확정하지 않는다.

## 1. 목적과 범위

최근 변경된 블록 이름, 한국어·영어·일본어 설명, Registry 목록, 입력칸 통합 및 기본값, COMMAND/EXECUTE/DIALOGUE 분류, 대화 미리보기 언어를 실제 편집기에서 검증한다. 신규 기능을 작성하거나 행동팩을 수정하는 작업이 아니다.

**사이트 QA(필수):** S00–S13. 게임에서 명령을 실행하지 않고 도구상자, 연결, JavaScript ↔ Blocks 변환, 도움말, 성능을 확인한다.

**인게임 QA(조건부):** G01–G07. 사이트 QA 후 별도 승인 및 준비가 확인될 때 기존 QA 환경에서만 실행한다. 이번 변경이 UI·현지화 위주이므로 S 단계만 통과한 경우 UI QA 완료로 판정할 수 있다. 실제 명령 실행까지 검증했다는 의미는 아니다.

### 이미 수행한 정적/모의 검사 — 다시 실게임 PASS로 집계 금지

| 항목 | 선행 결과 |
|---|---|
| 공식 PXT 13.2.21 / Minecraft target 2.2.14 컴파일, JS→Blocks XML | PASS (편집기 실조작 아님) |
| 16종 공개 입력, 8종 숨김 기본값 블록, 85개 입력 소켓 | PASS (PXT 메타데이터/모의 실행) |
| Registry 8,128종 도움말, 블록 상태 126종 지원 확인 문구 제거 | PASS (정적) |
| Core PowerShell 16.0.0 전체 검사, TS 18개 재생성, KO/JA 번역 복원 | PASS (PowerShell 7.6.11, 소스 커밋 1dbc0bd 기준) |
| 최신 버전 | master의 pxt.json에서 0.0.43 확인. **실제 편집기에 로드된 버전/커밋은 QA에서 확인해야 함.** |

## 2. 수행 원칙 및 준비

1. 사용자가 허용한 MakeCode 사이트 또는 Minecraft Education 창만 접근한다. 다른 앱, 개인 파일, 다른 월드 또는 프로젝트는 열지 않는다. 새 월드·프로젝트 생성 금지. 코드베이스/확장/행동팩 업데이트 또는 버전 변경은 하지 않는다.
2. 인게임에서 작업할 경우 월드 이름 `CBX QA`, 프로젝트 `UsedThis` 및 실제 Education 버전을 기록한다. 웹 MakeCode와 인게임 MakeCode의 결과를 분리한다.
3. 기존 코드를 변경하기 전에 JavaScript 전체 또는 기존 Blocks 화면을 확보하여 복원 기준으로 삼는다. 허용된 범위에서 테스트 코드 조각만 임시로 추가한다. 기준 코드 확보가 불가능하면 편집/실행 없이 관찰만 하고 BLOCKED로 기록한다.
4. 기존 `run` 등의 이벤트를 덮어쓰지 않는다. 임시 코드가 필요한 경우 별도 채팅 이벤트 `cbxqa43` 등을 생성하되 **S 단계에서는 실행하지 않는다**. 사용자가 사용 중인 이벤트 이름이면 다른 임시 이름을 선택한다.
5. 확장 반영 전/후의 실제 버전, 가능하면 커밋 SHA, MakeCode 버전, UI 언어를 기록한다. 0.0.43이라는 표기만으로 SHA 일치를 확정하지 않는다. 사이트 캐시 또는 이전 패키지 의심 시 증거를 남기고 업데이트 방법을 사용자에게 요청한다. 임의 릴리즈 생성·강제 갱신 금지.
6. 각 단계에서 실패/무응답이면 스크린샷과 당시 단계, 재현 횟수를 기록한다. 최대 15초 기다린 뒤 한 번만 다시 시도하고, 계속 응답이 없으면 BLOCKED로 남긴다. 같은 현상을 무한 반복하지 않는다.
7. 사용자 컴퓨터의 조작이 필요한 경우 사용자에게 알리고, 작업 중 사용자의 조작과 충돌하지 않도록 한다.

### 판정 기준

- **PASS:** 명시된 기대 결과를 실제로 확인. 관찰 증거가 있어야 한다.
- **FAIL:** 올바른 확장 반영 상태에서 기대 결과와 다른 동작을 재현.
- **MIXED:** 일부만 확인, 서로 다른 결과, 또는 경고/아이콘/데이터값 중 일부만 관찰.
- **BLOCKED:** 버전 반영, 환경·권한, 무응답 등으로 검사 자체를 진행할 수 없음.
- **미검증:** 실행하지 않았거나 확인할 수 있는 증거가 없음. PASS로 계산 금지.

## 3. 필수 MakeCode 사이트 UI QA

### S00 — 확장 반영 및 원본 확보 (P0)

- [ ] 확장 목록에서 `command_block_coding` 확인. 버전 0.0.43 및 실제 SHA 확인 여부 기록.
- [ ] 기존 프로젝트·언어·이벤트 목록을 기록. 기존 코드를 JavaScript로 확인하고 원본 보존 기준 마련.
- [ ] 기존 두 블록/이벤트 및 사용자의 코드가 그대로 있는지 확인.

**기대:** 올바른 확장 반영이 확인되고 기존 프로젝트가 손상되지 않는다. SHA를 직접 확인하지 못했다면 반드시 “SHA 독립 확인 없음”이라고 기재한다.

### S01 — COMMAND / EXECUTE 통합 분류 (P1)

1. COMMAND를 열고 아래 13개 하위 범주를 확인한다. 이전 EXECUTE C자형, EXECUTE 원블록, 교육용 명령이 별도 상위 카테고리로 남아 있지 않은지 확인한다.
2. 상위에는 원시 명령과 주석이 남고, 나머지는 해당 하위 범주에 나뉜다.
3. EXECUTE를 열고 C자형 → 원블록 실행·조건 조립 → RUN 용도별 제목의 순서로 나타나는지 확인한다.
4. 각 그룹에서 대표 블록을 끌어올 수 있는지 확인. 그룹 제목은 flyout 내부의 제목이며, 세 번째 접이식 메뉴가 아닌 것이 정상이다.

| COMMAND 하위 범주 | 기대 표시 수 (메타데이터 기준) |
|---|---:|
| 메시지·대화 | 16 |
| 플레이어·이동 | 18 |
| 인벤토리·아이템 | 29 |
| 엔티티·전투 | 31 |
| 건축·탐험 | 38 |
| 월드·환경 | 17 |
| 카메라·시각 효과 | 53 |
| 음향·음악 | 12 |
| 스코어보드·태그·조회 | 20 |
| 함수·자동화 | 22 |
| 서버·관리 | 7 |
| EXECUTE | 114 |
| 교육용 명령 | 31 |
| 상위 직접 도구 | 2 |

공개 COMMAND 총 410개. 모든 블록을 수동으로 세는 작업은 선택이며 대표 블록 접근 및 그룹 확인을 우선한다.

| EXECUTE 그룹 순서 | 기대 수 |
|---|---:|
| C자형 | 17 |
| 원블록 · 실행 및 조건 조립 | 17 |
| RUN · 메시지·대화 | 5 |
| RUN · 플레이어·이동 | 10 |
| RUN · 인벤토리·아이템 | 6 |
| RUN · 엔티티·전투 | 10 |
| RUN · 건축·탐험 | 12 |
| RUN · 월드·환경 | 9 |
| RUN · 카메라·시각 효과 | 8 |
| RUN · 음향·음악 | 3 |
| RUN · 스코어보드·태그·조회 | 3 |
| RUN · 함수·자동화 | 2 |
| RUN · 교육용 명령 | 11 |
| RUN · 명령어 직접 입력 | 1 |

교육용 RUN 11종: ability mayfly, worldbuilder, immutableworld, remove, agent interact, codebuilder navigate/reset, takepicture, resourceuri configure/clear target/clear. 이 단계에서는 위치와 연결만 확인한다. **CODEBUILDER RESET, REMOVE, RESOURCEURI 전체 CLEAR 등 상태 변경 명령을 실행하지 않는다.**

### S02 — DIALOGUE / PREVIEW 정리 (P1)

1. **DIALOGUE** 카테고리 하나에서 C자형 6개와 원블록 19개가 같은 목록 안에 나타나는지 확인한다. 예전 DIALOGUE C자형 상위 카테고리가 별도로 보이면 증거 저장.
2. C자형의 JSON 파일·장면·버튼, 원블록의 장면 조립·버튼·RUN 블록을 각각 하나씩 연결한다. 별도 대화 미리보기 카테고리 유지 확인.
3. 일반 PREVIEW에는 준비 안내, 진단 표시, 알림 언어의 공개 블록 3개만 남는지 확인. 팩 개수·날씨·바이옴 좌표의 반환형 조회 보조 블록 8개는 새 도구상자에 보여서는 안 된다.
4. COMMAND의 일반 조회 명령(날씨, 시간, 게임 규칙, LOCATE, LIST 등)은 계속 접근 가능해야 한다.
5. **대화 미리보기**에는 라이브 미리보기, NPC 대화 열기, 언어 선택, 미리보기 언어 설정의 4개 공개 블록을 확인. 대화 파일 진단 블록은 숨김이어야 한다. 일반 PREVIEW 진단 표시와 구분한다.

**기대:** 숨김 블록은 새 도구상자에서 없어지지만 과거 프로젝트에 사용된 블록/API를 삭제하거나 왕복 과정에서 잃지 않는다.

### S03 — 기타 ID·Registry 분류 및 선택기 (P1)

1. 상위 **기타 ID / OTHER ID / その他 ID**를 열고 효과, 마법 부여, 게임 규칙, 음악, 안개, 카메라 프리셋 6개 하위 목록을 확인. 이전 FIXED ID 표기 없음.
2. 아이템 ID와 블록 ID는 기존 별도 카테고리와 의미별 하위 목록을 유지한다. 아이템 ID 상위에는 통합 입력, MakeCode 아이템 선택기, MakeCode 블록(지급용) 선택기 3개가 보이는 것이 기대된다. 별도 “블록 ID → 아이템 ID” 변환 블록은 새 도구상자에서 숨김.
3. 엔티티 ID 상위에는 문자열 입력, MakeCode 동물 및 몬스터 이미지 선택기가 Registry 하위 목록보다 위에 있어야 한다.
4. 대표 하위 목록을 확인: 엔티티(가축/언데드/주민), 소리(걷기·점프/설치·파괴), 이벤트와 스폰 이벤트(언데드), 파티클/계열, 애니메이션/컨트롤러. 고정 ID는 영어 원래 코드값을 유지한다.
5. 게임 규칙의 참·거짓/정수/열거형, 블록 상태의 상태와 값 조합 및 해당 허용값 설명을 확인한다.

### S04 — 16종 공통 입력 명칭의 3개 언어 (P0)

한국어 → 영어 → 일본어로 편집기 언어를 바꿔 아래 블록의 레이블을 확인한 후 원래 언어로 복원한다. 언어 변경 자체가 불가능한 환경이면 가능한 언어만 확인하고 나머지 미검증으로 기록한다.

| 대상 | KO | EN (기본 레이블) | JA |
|---|---|---|---|
| Item | 아이템 ID | item ID | アイテム ID |
| Block | 블록 ID | block ID | ブロック ID |
| Entity | 엔티티 ID | entity ID | エンティティ ID |
| Particle | 파티클 ID | particle ID | パーティクル ID |
| Sound | 소리 ID | sound ID | サウンド ID |
| Effect | 효과 ID | effect ID | 効果 ID |
| Enchantment | 마법 부여 이름 | enchantment name | エンチャント名 |
| Gamerule | 게임 규칙 ID | game rule ID | ゲームルール ID |
| Music | 음악 트랙 ID | music track ID | 音楽トラック ID |
| Fog | 안개 ID | fog ID | フォグ ID |
| Camera preset | 카메라 프리셋 ID | camera preset ID | カメラプリセット ID |
| Family | 엔티티 계열 | entity family | ファミリー |
| Entity event | 이벤트 ID | event ID | イベント ID |
| Spawn event | 스폰 이벤트 ID | spawn event ID | スポーンイベント ID |
| Animation | 애니메이션 ID | animation ID | アニメーション ID |
| Controller | 애니메이션 컨트롤러 ID | animation controller ID | アニメーションコントローラー ID |

**기대:** 블록 레이블 안의 불필요한 직접 입력/Custom/Direct/を入力 표현이 없다. 단, 기존 도구상자 **직접 입력(Direct Input)** 그룹 자체와 카메라 프리셋의 기존 Custom 그룹은 유지한다. 커맨드의 Raw Command 직접 입력, 별도의 의미 있는 설명은 삭제 대상이 아니다.

### S05 — 도움말 현지화 및 문구 제거 (P0)

다음 대상을 한국어·영어·일본어에서 마우스 오버 또는 해당 편집기의 블록 도움말 방식으로 확인한다. 모든 Registry를 수동 탐색할 필요 없이 각 종류에서 최소 대표 1개를 확인한다.

- 대표 Registry: 빵, stone, zombie, random.click, speed, basic_flame_particle, sharpness, keepinventory, record.cat, fog_default, first_person, family, event, spawn event, animation, animation controller.
- 블록 상태: pillar_axis, ground_sign_direction, huge_mushroom_bits.
- 명령 블록: GIVE, SETBLOCK, EXECUTE 원블록, DIALOGUE 중 대표 하나.

| 확인 | 기대 |
|---|---|
| 도움말 현지화 | 각 UI 언어에 맞는 설명. 고정 Minecraft 코드명/값만 원문 영어 유지 |
| 일반 버전 지원 확인 문구 | KO `Education 버전 지원 여부를 확인하세요.` / `Education 버전별 지원 확인 필요.` 없음 |
| 영어·일본어 동일 문구 | EN `Check Education version support.` / `Verify Education version support.`, JA `Education のバージョン対応を確認してください。` / `Education のバージョン別対応を確認してください。` 없음 |
| 정보 보존 | 명령 용도, 정확한 ID, 상태 허용값 및 적용 블록 예시 등 의미 있는 도움말은 남음 |

리소스팩 컨트롤러의 실제 제약, 직접 이벤트 입력 시 대상 엔티티 확인, 특정 명령의 미지원 안내처럼 구체적 의미가 있는 제한은 실패 조건이 아니다. 이번 작업은 중복 상투 문구 제거이며 내부 Validator/진단 삭제가 아니다.

### S06 — 기존 MakeCode 이미지 선택기 5경로 (P0)

아래 블록을 테스트 작업 영역에 꺼내 커맨드 입력에 연결하고 아이콘 및 값이 나타나는지 확인한다. 사이트에서는 실행하지 않는다.

| 케이스 | 선택/연결 | 기대 |
|---|---|---|
| S06-1 | MakeCode 아이템에서 BREAD → GIVE | 빵 아이콘, 아이템값 보존 |
| S06-2 | MakeCode 동물에서 PIG → SUMMON | 돼지 아이콘/엔티티값 |
| S06-3 | MakeCode 몬스터에서 CREEPER → SUMMON | 크리퍼 아이콘/엔티티값 |
| S06-4 | MakeCode 블록에서 SAND → SETBLOCK | 모래 아이콘/블록값 |
| S06-5 | MakeCode 블록(지급용)에서 다이아몬드 블록 → GIVE | 지급용 블록 선택기, 다이아몬드 블록 아이콘/값 |

JS에서 빵을 COOKIE로 바꾼 다음 Blocks로 돌아와 쿠키 이미지와 값이 나타나는지 확인. 개발자가 MakeCode 자체의 선택기 목록을 확장한 것은 아니다. 공식 Item의 침대 색상 일부는 숨김 상수라 이미지가 삽 등으로 나타난 기존 관찰이 있다. **아이콘만 잘못된 경우 MIXED**, 값까지 잘못되면 FAIL. 기존 제한을 확인하되 숨김 후보를 새 확장의 누락으로 단정하지 않는다.

### S07 — 통합 아이템 ID 블록의 입력 연결과 타입 (P0)

동일한 `아이템 ID` 블록의 내부 입력 자리에 아래 값을 순서대로 연결한다. 바깥쪽은 GIVE의 item 입력.

| 케이스 | 연결할 값 | 기대 (값/생성 의미) |
|---|---|---|
| S07-1 | 문자열 `minecraft:diamond_sword` | 문자열 그대로 |
| S07-2 | 아이템 Registry의 빵 | 빵 ID |
| S07-3 | 블록 Registry의 standing_sign | 블록값으로 변환 → 지급용 oak_sign |
| S07-4 | MakeCode 블록 MUSHROOM14 | 검증된 갈색 버섯 블록 지급값 및 data 14 후보 보존 |
| S07-5 | 직접 블록 ID `lesson:custom` | Custom Namespace 보존, 실행하지 않음 |
| S07-6 | 문자열 `minecraft:standing_sign` | 텍스트 입력 그대로, 블록 별칭으로 강제 변환하지 않음 |
| S07-7 | 블록 ID `minecraft:air` | 지급용으로 유효하다고 간주하지 않음. 확인 가능한 경우 BLOCK_ITEM_UNMAPPED/차단, 실제 실행 금지 |

직접 텍스트, Registry reporter, MakeCode reporter의 **드래그 연결과 분리** 모두 확인한다. 텍스트 shadow가 다시 나타나면 기본값 확인. 실제 명령 문자열은 Preview에서 관찰할 수 있는 경우만 기록하고, JS에 블록 API 호출이 있다는 사실만으로 생성 명령을 확인했다고 쓰지 않는다. 기존 `MCFunctionItemLibrary.fromBlock` API/블록이 과거 코드에서 복원되는지 S12에서 별도 확인한다.

### S08 — 공통 ID 소켓 연결 및 교체 (P0)

아래 대표의 기본 입력(쉐도우 블록: 블록을 빼면 나타나는 기본 입력 블록)을 확인하고 해당 Registry/직접 ID를 장착·분리한다. 외부 명령 블록을 새로 만들 때 초기값을 기록한다. 85개는 정적 검사 수이며 이 수동 대표 시험으로 전수 실증했다고 기록하지 않는다.

| 명령·입력 | 초기값 예시 | 교체 시험 |
|---|---|---|
| GIVE, CLEAR item, REPLACEITEM, HASITEM | minecraft:stone (해당 활성 입력) | 빵 / 직접 아이템 ID |
| SETBLOCK, FILL, EXECUTE IF BLOCK, TESTFORBLOCK | minecraft:stone | 모래 / 직접 블록 ID |
| SUMMON, entity type 조건, RIDE | minecraft:zombie | 돼지 / 직접 엔티티 ID |
| PARTICLE | minecraft:basic_flame_particle | 파티클 Registry/직접 ID |
| PLAYSOUND, STOPSOUND | random.click (입력 활성 시) | 소리 Registry/직접 ID |
| EFFECT 적용, ENCHANT | speed, sharpness | 각각 Registry/직접 ID |
| GAMERULE 조회·boolean, 정수, enum | keepinventory / randomtickspeed / playerwaypoints | 해당 ID 선택 |
| MUSIC, FOG PUSH, CAMERA SET | record.cat / minecraft:fog_default / minecraft:first_person | 해당 Registry/직접 ID |
| FAMILY, PLAYANIMATION, EVENT | monster / animation.creeper.swelling / minecraft:entity_spawned | 해당 Registry/직접 ID |

특히 기본값을 보존하기 위해 추가한 숨김 입력 8종은 다음과 같이 확인한다.

| 명령/필드 | 기대 기본값 |
|---|---|
| AGENT COLLECT의 선택적 아이템 (입력 펼쳤을 때) | minecraft:white_wool |
| AGENT SETITEM | minecraft:orange_wool |
| EVENT ENTITY의 선택적 owner entity 힌트 | minecraft:cow |
| GAMERULE 정수 | randomtickspeed |
| GAMERULE enum | playerwaypoints |
| FOG PUSH | minecraft:fog_default |
| CAMERA SET 계열 | minecraft:first_person |
| SUMMON/RIDE 선택적 스폰 이벤트 | 빈 문자열(이벤트 미지정) |

**기대:** 공개 블록과 숨김 기본값 블록의 표시명·연결 타입이 동일하며, 숨김 기본값 블록이 도구상자에 추가 중복으로 나타나지 않는다. 특히 일본어/영어에서도 연결되어 있는 블록의 이름을 확인한다.

### S09 — 선택 인수 및 기존 기본값 보존 (P0)

활성 입력을 펼쳤다가 값 지정 → 접기/빼기 → JS ↔ Blocks 왕복 후 다시 확인한다. 접힌 상태에서 보이는 기본 쉐도우가 있다고 해서 선택 인수가 실제로 전달됐다고 간주하지 않는다.

| 케이스 | 조작 및 기대 |
|---|---|
| S09-1 CLEAR | 전체/아이템 지정 모드가 모두 가능. 아이템 미지정의 의미가 보존됨 |
| S09-2 EFFECT clear | 효과 생략 가능, 지정 시 특정 효과만 해제하는 구조 유지 |
| S09-3 STOPSOUND | 소리 생략/지정 구조 유지 |
| S09-4 SUMMON/RIDE | 스폰 이벤트 생략/빈 값/명시 ID를 구분. 빈 기본값이 강제로 명령 인수에 추가되지 않음 |
| S09-5 AGENT COLLECT | 미지정 시 all 의미, 명시 시 아이템값 유지 |
| S09-6 EVENT ENTITY | owner entity 힌트 생략 가능, 문자열 및 엔티티 블록 입력 모두 보존 |
| S09-7 GIVE | 개수와 data 선택 인수 생략 구조 유지. 명시적 data 0은 누락 값으로 바뀌면 안 됨 |
| S09-8 선택자 | 이름/태그/family 자유 문자열 입력 유지. Custom namespace를 고정값만 허용하도록 바꾸지 않음 |

위 명령은 사이트에서 구조와 값만 확인한다. CLEAR 전체, EFFECT 전체, STOPSOUND 전체 및 기타 상태 변경 명령을 실제 실행하지 않는다.

### S10 — 대화 미리보기 29개 언어와 기본값 (P1)

1. 대화 미리보기 언어 선택 블록의 드롭다운을 열어 29종인지 확인한다. 파일 정의용 언어 선택과 미리보기용 선택 목록이 동일한지 비교한다.
2. 한국어 환경에서 한국어/영어/일본어/독일어/프랑스어(캐나다)/중국어(번체)/우크라이나어 등을 선택할 수 있고 각 코드가 나타나는지 확인.
3. 언어 파일 정의 기본값은 `en_US`; 라이브 미리보기·NPC 열기·미리보기 언어 설정 기본값은 `ko_KR`. 라이브 미리보기 언어 옵션 생략 기능도 유지.
4. 코드 `de_DE`와 임의 문자열(Custom locale)은 JS↔Blocks 왕복의 문자열 보존만 확인한다. 해당 번역 리소스나 Minecraft 실행 지원 여부는 여기서 판단하지 않는다.
5. 편집기 UI 언어를 영어·일본어로 바꾸고 목록의 언어명 현지화 및 언어 코드 유지 여부 확인. UI 표시 언어 변경과 NPC 미리보기 언어 설정은 서로 독립적이다.

29 코드(누락 대조용):
`ko_KR, en_US, en_GB, ja_JP, zh_CN, zh_TW, bg_BG, cs_CZ, da_DK, de_DE, el_GR, es_ES, es_MX, fi_FI, fr_CA, fr_FR, hu_HU, id_ID, it_IT, nb_NO, nl_NL, pl_PL, pt_BR, pt_PT, ru_RU, sk_SK, sv_SE, tr_TR, uk_UA`.

**주의:** 목록에 29개 언어가 있다는 것과 번역 문장 29종이 실제 존재한다는 것은 다르다. 실행 가능한 행동팩/번역 정의가 있는지 별도 검증한다.

### S11 — 성능·스크롤·툴팁 회귀 (P1)

기존 렉이 심했던 아이템 ID / 블록 ID와 소리 ID / 이벤트 / COMMAND → EXECUTE를 우선 확인한다.

1. 같은 환경에서 각 상위 카테고리/큰 하위 범주를 열고, 첫 블록 표시까지 체감 시간 기록(초).
2. 목록 중간과 끝까지 스크롤, 임의 Registry 블록 위 마우스 오버 → 정상 도움말 표시 여부, 다른 카테고리 전환이 가능한지 관찰.
3. 동일 목록을 닫았다가 다시 열어 두 번째와 세 번째 지연 기록. 최초 캐시와 재열기를 구분한다.
4. 지연·무응답·스크롤 불가·툴팁 미표시 재현 시 해당 범주/언어/블록 수 및 캡처 기록.

| 대상 | 1회 | 2회 | 3회 | 스크롤 | 툴팁 | 판정 |
|---|---|---|---|---|---|---|
| 아이템 ID / 대표 하위 | | | | | | |
| 블록 ID / 대표 하위 | | | | | | |
| 소리 ID / 설치·파괴 | | | | | | |
| 이벤트 / 언데드 | | | | | | |
| COMMAND / EXECUTE | | | | | | |

시간 기준은 관찰용이다. 전후 비교 측정값이 없으면 속도 향상 배수나 렉 완전 해결을 단정하지 않는다.

### S12 — JavaScript ↔ Blocks 왕복 및 숨김 레거시 호환 (P0)

1. S06–S10 대표 테스트 블록을 임시 이벤트 내에서 각각 조립한 후 Blocks → JS → Blocks → JS 두 번 왕복한다. 코드와 블록 연결·텍스트·숫자(특히 data 0)·빈 선택 인수의 보존을 확인한다.
2. 기존 프로젝트에 숨김 API가 사용되어 있다면 왕복 이후에도 없어지거나 회색 원시 JS 블록으로 바뀌지 않는지 확인한다. 없다면 아래 **소스 검증된 컴파일용 예시**를 임시 이벤트에 추가해 변환만 검사할 수 있다. 실제 실행 금지.

~~~typescript
player.onChat("cbxqa43_legacy", function () {
    Command.give(
        MCFunctionFields.self(MCFunctionFields.noSelectorCondition()),
        MCFunctionItemLibrary.fromBlock(MCFunctionBlockLibrary.standingSign())
    )
    Command.give(
        MCFunctionFields.self(MCFunctionFields.noSelectorCondition()),
        MCFunctionFields.itemIdTextShadow("minecraft:stone")
    )
    Command.summon(MCFunctionFields.entityInput("minecraft:zombie"))
    Command.cameraSet(
        MCFunctionFields.self(MCFunctionFields.noSelectorCondition()),
        Command.cameraPresetCustom("lesson:old")
    )
})
~~~

예시 이름 충돌 시 변경한다. 기존 파일 전체를 이 코드로 덮어쓰지 않는다.
3. 새 공개 ID 블록과 옛 숨김 블록은 기존 API/blockId를 유지하는 것이 정상. 일반 PREVIEW의 숨김 조회 블록도 기존 사용 사례가 있다면 확인.
4. JS 형태가 조금 정규화되는 것은 곧바로 FAIL이 아니다. 값, 인수, 호출 기능, 블록 연결이 동일해야 한다. 쉐도우/실제 입력 구분을 캡처한다.

### S13 — 원상 복구 및 완료 기준 (P0)

- [ ] 임시 블록/이벤트만 제거하고 기존 JavaScript/Blocks를 원본과 비교.
- [ ] 기존 `run` 이벤트 및 원래 블록 보존 확인. 이전 언어로 복원.
- [ ] 실제 게임 명령 미실행 여부 기록.
- [ ] 기존 코드가 변환 중 사라졌다면 임의 재작성하지 말고 원본 기준으로 안전하게 복원. 복구 실패 시 즉시 사용자에게 알림.

**사이트 QA 통과 기준:** S00 확인, P0 케이스의 명확한 PASS 및 원본 복원, P1의 결과·미검증 범위 명시. P0 FAIL/BLOCKED가 남으면 전체 합격을 선언하지 않는다.

## 4. 선택적 인게임 회귀 QA — 사용자 승인 후에만

환경: 기존 CBX QA 월드 / UsedThis. 허용된 테스트 자리·단일 플레이어 대상만. 테스트 전 기존 상태(인벤토리, 테스트 블록 위치·값·상태, 코드)를 기록하고 원복할 수 있는지 확인한다. 실행 전에 대상·좌표·행동팩 활성 여부가 불명확하거나 사용자 원본 상태를 보존할 수 없다면 해당 검사 BLOCKED.

**이번 QA는 UI 변경의 대표 실행 확인용으로, 과거의 GIVE/SETBLOCK 전수 매핑 QA 또는 Education 명령 검증을 대체하지 않는다.**

| ID | 절차 | 기대·관찰 포인트 |
|---|---|---|
| G01 | GIVE: MakeCode 빵 선택기 / 통합 아이템 ID의 `minecraft:bread` 각각 소량 지급 | 두 입력 모두 빵 지급. 수량·아이콘·출력 메시지 기록. 사용자의 기존 아이템 제거 금지 |
| G02 | GIVE: MakeCode 지급용 다이아몬드 블록, standing_sign BlockValue 경로 | 해당 아이템 지급, 표지판은 oak_sign 변환. 실제 관찰과 명령 생성 여부 구분 |
| G03 | GIVE: Block.Bed + 명시 data 14, MUSHROOM14의 기본 data | 빨간 침대, 갈색 버섯 블록. 정확한 data는 명령 문자열 또는 관찰 가능한 신뢰할 수 있는 증거가 있을 때만 PASS. 아이콘/종류만 확인하면 해당 세부 항목 MIXED |
| G04 | SETBLOCK: 지정된 테스트 위치에 SAND, 다음 MUSHROOM14 | 모래 설치, 버섯 블록의 huge_mushroom_bits=14 확인(상태 확인 수단 가능 시). 원래 자리 복원. 침대·표지판·현수막을 자동 보정해서 설치하도록 요구하지 않는다 |
| G05 | EXECUTE: C자형 RUN SAY 및 원블록 RUN SAY 각각 고유한 QA 문자열 → 대표 GIVE 또는 SETBLOCK 1건 | 각 실행 결과 및 예상 명령 조건/값 유지. 반영된 브리지 전송 성공과 실제 결과를 구분 |
| G06 | 정의된 테스트용 대화가 있는 경우에만 미리보기 언어를 ko_KR → en_US → ja_JP로 바꿔 각각 열기 | 같은 scene에 대해 정의된 언어의 제목/문장/버튼 사용. 번역 미정의 또는 팩 미설치면 BLOCKED. 채팅 전송 로그만 있고 UI 관찰 불가 시 MIXED. 기존 NPC·장면 변경 금지 |
| G07 | 사용자 승인한 안전한 명시 data/state 충돌 케이스만 검사 (예: MUSHROOM14와 다른 명시 상태) | 명시값 우선, NATIVE_ITEM_DATA_OVERRIDE 또는 NATIVE_BLOCK_STATE_OVERRIDE 경고. 경고 미관찰은 이유 기록; 명령 정상/경고 확인은 별도 판정 |

- CLEAR 전체, 효과 전체 해제, CODEBUILDER RESET, RESOURCEURI 전체 CLEAR, REMOVE, 월드 설정 변경 등 파괴적/상태 변경이 큰 명령은 이 대표 실행 QA에서 제외한다. 기존 별도 QA 결과 및 원장과 대조한다.
- Custom ID, 공기·미매핑 ID는 실제 실행하지 않고 S 단계에서 연결/진단만 확인한다.
- 명령 문자열이나 검증 상태 조회가 불가능하면 보이는 결과만 기록한다. 이미 실행된 명령을 단순 확인 목적으로 무한 반복하지 않는다.
- 행동팩 수정·재빌드·재설치 금지. 기존 팩으로 수행할 수 없다면 BLOCKED. 새로 생성된 임시 아이템/변경한 테스트 블록만 원복하며 기존 인벤토리를 일괄 CLEAR하지 않는다.

## 5. QA 결과 보고 양식 (필수)

### 환경/버전

| 항목 | 기록 |
|---|---|
| 평가일/시간 | |
| MakeCode 사이트/인게임 | |
| 실제 UI 언어 / 테스트 언어 | |
| 확장 버전/커밋 SHA | |
| SHA 직접 검증 여부 / 근거 | |
| Education 버전 / 월드 / 프로젝트 (인게임일 때) | |
| 기존 행동팩 및 사용 환경 (인게임일 때) | |

### 항목별 결과

각 하위 케이스를 개별 작성한다. 예: S07-3, S08-CAMERA, S10-JA. 언어별 결과가 다르면 구분한다.

| ID | PASS/FAIL/MIXED/BLOCKED/미검증 | 실제 관찰·입력·기대와 차이 | 증거 위치(스크린샷/로그) |
|---|---|---|---|
| S00 | 미검증 | | |
| S01 | 미검증 | | |
| S02 | 미검증 | | |
| S03 | 미검증 | | |
| S04 | 미검증 | | |
| S05 | 미검증 | | |
| S06 | 미검증 | | |
| S07 | 미검증 | | |
| S08 | 미검증 | | |
| S09 | 미검증 | | |
| S10 | 미검증 | | |
| S11 | 미검증 | | |
| S12 | 미검증 | | |
| S13 | 미검증 | | |
| G01–G07 | 미검증 (별도 승인 필요) | | |

### 최종 요약

- 사이트 QA: PASS __ / FAIL __ / MIXED __ / BLOCKED __ / 미검증 __
- 인게임 QA: 수행 여부 __ / PASS __ / FAIL __ / MIXED __ / BLOCKED __ / 미검증 __
- 주요 실패 재현 방법:
- 확정 실패와 미검증 구분:
- 기존 프로젝트/원래 이벤트·언어/테스트 자리/인벤토리 원복 확인:
- 다음 개발 작업 또는 추가 검증 제안:

**원래 QA 채팅에 위 결과를 Markdown으로 전달한다.** 화면을 확인하지 못했거나 동작하지 않는 경우 사실대로 기록하고 새로운 기능 구현·릴리즈·코드 수정은 수행하지 않는다.

## 6. 근거 자료

최신 master 0.0.43의 실제 `pxt.json` 및 다음 소스를 기준으로 기대값을 작성했다.

- [공통 ID 및 기본값 회귀 테스트](https://github.com/crosschang/command_block_coding/blob/490eaf688e313ce6bfee80bafb0debdc9f582b5c/tests/dev/id_shadow_regression.cjs)
- [COMMAND / EXECUTE 분류 회귀 테스트](https://github.com/crosschang/command_block_coding/blob/490eaf688e313ce6bfee80bafb0debdc9f582b5c/tests/dev/command_navigation_regression.cjs)
- [Dialogue 및 29개 언어 회귀 테스트](https://github.com/crosschang/command_block_coding/blob/490eaf688e313ce6bfee80bafb0debdc9f582b5c/tests/dev/dialogue_navigation_regression.cjs)
- [PREVIEW 공개/숨김 회귀 테스트](https://github.com/crosschang/command_block_coding/blob/490eaf688e313ce6bfee80bafb0debdc9f582b5c/tests/dev/preview_navigation_regression.cjs)
- [MakeCode 기본 선택기와 변형값 기록](https://github.com/crosschang/command_block_coding/blob/490eaf688e313ce6bfee80bafb0debdc9f582b5c/docs/MAKECODE_NATIVE_ID_CATALOG_KO.md)
- [Registry 도움말·도구상자 및 PowerShell 검증 기록](https://github.com/crosschang/command_block_coding/blob/490eaf688e313ce6bfee80bafb0debdc9f582b5c/docs/REGISTRY_BLOCK_HELP_BACKLOG_KO.md)

정적 검사에서 확인된 UI 메타데이터는 실제 화면과 다를 수 있으므로 이 요청서에서는 기대값으로만 사용한다.

## 7. 인게임 MakeCode 편집기 관찰 (2026-12-28)

사용자가 지정한 열린 월드의 `UsedThis`를 사용했다. 편집기 언어는 한국어, MakeCode for Minecraft는 `2.2.14`, MakeCode 엔진은 `13.2.21`이었다. 파일 탐색기에 확장 `v0.0.43`이 표시됐다. SHA 독립 확인 없음. 아래 판정은 열린 인게임 편집기에서 관찰한 항목에만 적용한다.

| ID | 판정 | 실제 관찰 |
|---|---|---|
| S00 | MIXED | `UsedThis`와 확장 버전 확인. 전체 원본 대조와 실제 SHA 확인은 미실행. |
| S01 | MIXED | COMMAND 하위 범주 13개와 상위의 주석·직접 입력 명령 확인. EXECUTE에서 C자형 → 원블록 → RUN 목록 확인. RUN 제목 전수 및 그룹별 드래그 대조는 미실행. |
| S02 | MIXED | DIALOGUE 한 메뉴에서 C자형 6개와 원블록 시작 확인. 일반 미리보기 3개, 대화 미리보기 4개 확인. 원블록 19개 전수 및 연결은 미실행. |
| S03 | MIXED | 기타 ID 하위 목록 6개, 아이템 ID 상위 3개, 엔티티 ID 상위의 직접 입력과 동물·몬스터 선택기 확인. |
| S04·S05 | 미검증 | 일부 한국어 모델을 관찰했다. 16종 레이블과 도움말의 한·영·일 대조는 미완료. |
| S06-1 | MIXED | 이미지 선택기에서 빵을 선택해 `GIVE` 안에 연결했다. JS에 `BREAD` 확인. `COOKIE`로 바꾼 후 JS → Blocks → JS에서 값 보존 확인. 쿠키 아이콘은 별도 대조하지 않았다. |
| S07·S08 | MIXED | `GIVE`의 기본 `minecraft:stone` 및 통합 아이템 ID 내부에 MakeCode 아이템 선택기가 연결됨을 확인했다. 나머지 입력 유형과 분리 후 기본값 복귀는 미검증. |
| S09-7 | MIXED | GIVE에서 두 선택 인수를 펼쳤고 `giveCount(1)`과 명시적 `giveData(0)`이 왕복 후 유지됐다. 다시 접었을 때 인수가 생략되는지는 미검증. |
| S10 | MIXED | 한국어 화면의 미리보기 선택기에서 기대 언어 코드 29개 확인. 미리보기 선택기와 NPC 열기의 `ko_KR` 및 라이브 미리보기 언어 옵션의 접힌 상태를 확인했다. 파일 정의용 목록 및 `en_US` 기본값, 영·일 표시, 임의 언어 코드 왕복은 미검증. |
| S11 | 미검증 | EXECUTE와 언어 목록을 스크롤했으나 대형 목록의 반복 시간과 툴팁은 측정하지 않았다. |
| S12 | MIXED | 시험 이벤트 `cbxqa43_bread_ui`의 COOKIE·data 0, `cbxqa43_legacy_ui`의 `fromBlock`, `itemIdTextShadow`, `entityInput`, `cameraPresetCustom` 호출과 값이 왕복 뒤 남았다. 레거시 이벤트가 회색 JS 블록으로 나왔는지는 미검증. |
| S13 | MIXED | 사용자 요청에 따라 시험 이벤트를 `UsedThis`에 남겼다. 월드 명령은 실행하지 않았다. |
| G01–G07 | 미검증 | 이번에는 편집기 UI를 사용했고 게임 안 명령 실행은 하지 않았다. |

### GIVE에 블록값을 넣는 경로 추가 확인

| ID | 판정 | 실제 관찰 |
|---|---|---|
| S06-1 | PASS | 이전에 선택한 빵을 JS에서 쿠키로 바꾼 결과가 이번 블록 화면에서 쿠키 아이콘으로 표시됐다. |
| S06-5 | PASS | `MakeCode 블록 ID (지급용)` 선택창에서 다이아몬드 블록을 골라 `GIVE`의 통합 `아이템 ID` 안에 끌어 연결했다. 블록↔JS 왕복 후 아이콘과 `fromMakeCodeBlock(DIAMOND_BLOCK)`을 확인했다. |
| S07-3 | MIXED | `standingSign()`이 통합 아이템 ID 내부 `블록 minecraft:standing_sign`으로 표시되고 왕복 후 호출이 보존됐다. 지급용 `oak_sign` 변환과 실제 지급은 미검증. |
| S07-4 | MIXED | `fromMakeCodeBlock(MUSHROOM14)`가 통합 아이템 ID에 연결된 지급용 선택기와 갈색 버섯 블록 아이콘으로 표시됐다. 왕복 후 `MUSHROOM14` 보존 및 선택적 `data` 인수 생략을 확인했다. 최종 지급용 데이터 값 `14`와 실제 지급은 미검증. |

`UsedThis`에는 기존 쿠키 시험과 새 시험 이벤트 `cbxqa43_give_block_ui`, `cbxqa43_give_block_variants_ui`를 남겼다. MakeCode 실행과 게임 채팅 명령은 사용하지 않았다.

### GIVE 실게임 지급 재검증

같은 열린 월드에서 `UsedThis`를 실행했다. `시험 플레이어`의 핫바는 시험 전에 비어 있었다. 각 시험 이벤트를 한 번씩 실행해 게임의 지급 메시지와 핫바를 함께 확인했다. 브릿지 요청 ID나 내부 실행 경로는 확인하지 않았다.

| ID | 판정 | 관찰 |
|---|---|---|
| G02 다이아몬드 블록 | PASS | `cbxqa43_give_block_ui`로 다이아몬드 블록 1개 지급, 핫바 첫 칸 확인. |
| G02 / S07-3 표지판 | PASS (지급·변환) | `cbxqa43_give_block_variants_ui`의 `standingSign()`으로 참나무 표지판 1개 지급. `/clear @s minecraft:oak_sign -1 0` 조회에서도 1개 일치. |
| G03 / S07-4 `MUSHROOM14` | PASS (버섯 하위 항목) | 같은 이벤트에서 갈색 버섯 블록 1개 지급. 제거 수량을 0으로 둔 `/clear @s minecraft:brown_mushroom_block 14 0`은 1개 일치, 데이터 `13` 대조는 일치 없음. 조회 후에도 아이템이 핫바에 남아 있었다. |
| G03 `Block.Bed` | PASS (침대 하위 항목) | `cbxqa43_give_bed_ui`를 추가하고 블록 화면에서 지급용 침대 입력과 개수 `1`, 명시적 데이터 `14`를 확인했다. 한 번 실행해 `빨간색 침대 × 1` 지급 메시지와 핫바 첫 칸을 확인했다. `/clear @s minecraft:bed 14 0`은 1개 일치, `/clear @s minecraft:bed 0 0`은 일치 없음. 시험용 침대만 제거한 뒤 빈 핫바 확인. |

아이템 종류와 수량이 일치하는 시험 핫바 슬롯 0·1·2만 공기로 교체했다. 게임 메시지와 빈 핫바를 확인했다. `UsedThis` 시험 코드는 남겨 두었다.

### G04–G05 설치 및 EXECUTE 회귀 확인

| ID | 판정 | 관찰 |
|---|---|---|
| G04 모래 | PASS | `(3,123,0)`은 공기였고, 아래 `(3,122,0)`의 빈 칸에 `keep`으로 유리 받침을 설치했다. `cbxqa43_setblock_ui 1`을 한 번 실행한 뒤 `/testforblock 3 123 0 minecraft:sand`가 일치했다. |
| G04 `MUSHROOM14` | PASS | 같은 좌표에서 `cbxqa43_setblock_ui 2`를 한 번 실행했다. `/testforblock`에서 `brown_mushroom_block`의 `huge_mushroom_bits=14`는 일치했고 `13`은 불일치했다. 시험 블록과 유리 받침을 제거한 뒤 두 위치를 한 번에 조회해 `CBX_QA43_G04_RESTORED`를 확인했다. |
| G05 C자형 / 원블록 `RUN SAY` | PASS | `cbxqa43_execute_ui 1`, `2`를 각각 한 번 입력했다. `CBX_QA43_G05_C_SAY`와 `CBX_QA43_G05_ONE_SAY`가 채팅 이력에 각각 한 번 표시됐다. 두 형태의 `as @s`와 각 RUN 연결을 블록 화면에서 확인했다. |
| G05 원블록 `RUN SETBLOCK` | PASS (월드 결과) | `cbxqa43_execute_ui 3`의 `if block`이 공기인 `(3,123,0)`을 검사하고 금 블록을 놓았다. 첫 조회 시 공기였으나 재전송 없이 후속 조회에서 금 블록을 확인했다. `/scriptevent cbxp4o2h:ping qa43g05`는 `PING_OK`. 개별 요청 ID·ACK는 관찰하지 않았다. 금 블록을 제거하고 공기로 복원된 것을 확인했다. |

두 시험 이벤트는 `UsedThis`에 남겼다.

### G01·G07 실행용 입력

첫 시도에서는 인게임 MakeCode의 흰 화면으로 실행이 막혔다. 화면 복구 후 기존 월드의 `UsedThis`에 아래 코드를 추가하고 실행했다.

| ID | 판정 | 실게임 관찰 |
|---|---|---|
| G01 | PASS (지급) | `cbxqa43_give_checks 1`의 `fromMakeCodeItem(BREAD)`와 `2`의 `minecraft:bread`가 각각 빵 1개를 지급했다. 채팅의 두 지급 메시지와 핫바 빵 아이콘을 확인했다. 핫바 첫 칸에 빵이 정확히 2개 있을 때만 공기로 교체하는 명령이 성공했다. 개별 실행 경로는 미확인. |
| G07 | PASS (값·경고) | `cbxqa43_give_checks 3`에서 `NATIVE_ITEM_DATA_OVERRIDE`를 확인했다. 브릿지 요청 `q900736_3`이 `DONE` 및 `P4O2D_ACK_DONE`을 반환했다(`poll=1`). 갈색 버섯 블록 지급 후 제거 수량 `0`으로 조회한 결과, 명시값 `13`은 1개, 기본값 `14`는 일치 없음이었다. |

시험용 아이템이 들어간 핫바 첫 칸만 정리하고 빈 핫바를 확인했다. `cbxqa43_give_checks 4`로 시험용 진단을 껐다. 시험 코드는 `UsedThis`에 유지했다.

`cbxqa43_give_checks 1`과 `2`는 빵 선택기와 통합 ID 문자열을 각각 시험한다. 시험 전·후에 제거 수량을 0으로 지정한 `/clear @s minecraft:bread -1 0`으로 수량을 비교하고, 새로 지급된 아이템만 정리한다. `3`은 `MUSHROOM14`에 `giveData(13)`을 명시한다. 조건에 맞는 아이템이 `13`에만 존재하는지 조회하고 `NATIVE_ITEM_DATA_OVERRIDE` 표시 여부를 별도로 기록한다. `4`는 시험에서 켠 진단 표시를 끈다.

```typescript
player.onChat("cbxqa43_give_checks", function (test) {
    if (test == 1) {
        Command.give(MCFunctionFields.self(MCFunctionFields.noSelectorCondition()),
            MCFunctionItemLibrary.custom(MCFunctionItemLibrary.fromMakeCodeItem(BREAD)), Command.giveCount(1))
    } else if (test == 2) {
        Command.give(MCFunctionFields.self(MCFunctionFields.noSelectorCondition()),
            MCFunctionItemLibrary.custom("minecraft:bread"), Command.giveCount(1))
    } else if (test == 3) {
        Preview.diagnostics(true)
        Command.give(MCFunctionFields.self(MCFunctionFields.noSelectorCondition()),
            MCFunctionItemLibrary.custom(MCFunctionItemLibrary.fromMakeCodeBlock(MUSHROOM14)),
            Command.giveCount(1), Command.giveData(13))
    } else if (test == 4) {
        Preview.diagnostics(false)
    }
})
```
