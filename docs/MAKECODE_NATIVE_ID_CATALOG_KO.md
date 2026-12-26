# MakeCode 기본 선택기 전체 상수 분석 및 명령 ID 매핑

- 기록일: 2026-12-24
- 대상: Minecraft Education MakeCode target **2.2.14** (PXT 13.2.21), Extension **0.0.40 유지**
- 기준 저장소: `crosschang/command_block_coding`, 사용자 버전 변경 커밋 `c09c5c0`
- 상태: 전체 선언 분석, 1,211개 ID 정적 매핑/모의 커맨드 경로 PASS, 30개 보류
- 기존 시험판 사용자 제공 UI QA PASS. 확장된 전체 매핑의 실제 MakeCode 컴파일/게임 실행은 미검증.

> **2026-12-25 1차 QA 갱신** · [지도·침대 실게임 결과와 다음 검증](#qa-20261225)을 우선 참고한다. 7~8절은 초기 관찰 기록이다. 아래 매핑 수치는 현재 소스 기준이다.

## 1. 전체 분석 결과

| 종류 | 공식 선언 수 | ID 매핑 | 보류 |
|---|---:|---:|---:|
| Block | 767 | 758 | 9 |
| Item | 386 | 365 | 21 |
| AnimalMob | 46 | 46 | 0 |
| MonsterMob | 42 | 42 | 0 |
| 합계 | 1,241 | 1,211 | 30 |

위 수는 공개 이미지 선택기의 표시 개수가 아니라 공식 target에 선언된 숫자 상수 수이다. 숨김 상수도 분석에 포함한다. 같은 종류 내 숫자 중복은 없으나 종류 간 숫자는 구분하지 못할 수 있다. 문자열이 같아지는 서로 다른 숫자 값은 명시적으로 확인한 명칭 별칭(레거시/현재 좀비화 피글린 스폰 알)을 제외하고 보류한다.

## 2. 데이터 및 근거

- [공식 MakeCode 2.2.14 target.js](https://cdn.makecode.com/blob/8409769c048943ae2666f2308ee25f13491a425c/target.js): `enums.d.ts`, `constants.ts`, 네 선택기의 metadata. SHA-256을 데이터에 기록.
- 기존 Bedrock Registry: `registry/source/bedrock/{blocks,items,entities}.json` (각 공식 MicrosoftDocs 출처/수집일).
- [공식 Mojang 영어 리소스](https://github.com/Mojang/bedrock-samples/blob/main/resource_pack/texts/en_US.lang): 이름이 다른 일부 ID의 근거. 사용한 원본의 SHA-256을 기록. main 스냅샷은 이후 갱신될 수 있다.
- `registry/source/makecode/native_ids_2.2.14.json`: **모든 1,241개**의 종류, 상수명, enumMember, 정확한 숫자, 표시명, 숨김 여부, 결과 ID 및 판정 근거. 미확인 값은 status=pending이고 commandId는 비어 있다.
- `native_id_pilot_2.2.14.json`은 전 단계 원본 보존. 이후 확장의 데이터와 비교하여 기존 11개 매핑의 보존을 검사한다.

매핑 기준: 영어 상수명과 표시명 및 Registry 일치를 우선하고, 이름이 달라진 값은 공식 영어 리소스나 검토한 의미상 별칭을 사용한다. 스폰 알은 `spawn_*` 숫자를 그대로 넘기지 않고 명시적인 Registry의 `*_spawn_egg` ID로 매핑한다. 고위 비트(data)가 있는 상수도 데이터 손실 없이 **전체 정수값**을 조회 키로 사용한다. 현재 Registry에서 동일한 의미의 별도 현대 ID가 있어야 변형을 문자열만으로 매핑한다. 숫자 자체를 Bedrock 숫자 ID와 동일하다고 가정하지 않는다.

이 자료는 명령 ID의 정적 후보 매핑이다. 공식 Registry에 존재하는 값이라도 Education에서 특정 버전·팩에서 실제 실행되는지는 별도 검증이 필요하다. 특히 이름 기반/레거시 의미 검토 매핑을 전부 실게임 PASS로 보지 않는다.

## 3. 적용 방식

기존 공개 블록 4종의 blockId, API, 그룹 순서, AST 및 공통 타입은 변경하지 않는다. 기존 `MCFunctionMakeCodeNativePilot` 내부 이름을 유지하여 파일명이나 공개 블록을 바꾸지 않는다.
`tools/generate_makecode_native_pilot.cjs`는 전체 자료에서 매핑된 행만 생성하고, 동일 종류의 Registry 포함 여부, 원본 완전성, 중복 숫자 및 원래 11개 매핑의 유지 여부를 검사한다. Runtime은 종류별 정렬 배열과 이진 탐색으로 조회한다(최대 767개 조회, 숫자를 분해/잘라내지 않음).

보류 값은 이전처럼 `NATIVE_ID_UNMAPPED` 알림과 검증 실패를 발생시킨다. 빈 문자열로 대체하거나 기본 ID로 대체하지 않는다. 기존 직접 입력·Registry 블록, 버전과 행동팩은 그대로 유지한다.

## 4. 보류 처리 (30개)

| 종류 | 대상 | 이유 |
|---|---|---|
| 블록 | TALLGRASS, MUSHROOM0/14/15, STONECUTTER | 레거시 표현/상태/다른 ID와의 충돌 |
| 블록 | SLATE, POSTER, BOARD | Education 사용자 확인에 따라 SETBLOCK 매핑 대상에서 제외. 원본 보류 행은 유지(9.4절) |
| 블록 | BANNER | 바닥형 대응 근거 확보, 명시적 방향 0 대조 PASS. 확장 매핑은 아직 보류(10절) |
| 아이템 | 16개 침대 색상(BED_ITEM 포함) | 단일 문자열 bed만으로 기존 색상 정보 보존 불가 |
| 아이템 | ROSE_RED, CACTUS_GREEN, DANDELION_YELLOW, CLOWNFISH | 신규 상수와 동일 ID 충돌 가능성, 역사적 별칭 검토 |
| 아이템 | EMPTY_LOCATOR_MAP | empty_map에서 지도 데이터 구분 필요 |

정확한 상수명과 원래 숫자 및 판정 이유는 데이터의 pending 행을 확인한다. 변형을 처리하려고 기존 Command/AST/Selector에서 직접 입력한 ID를 막지 않는다. 침대·지도 등은 이후 기존 GIVE data/BlockStates 구조 재사용 가능성을 검토한다.

## 5. 검증과 QA

- `node tools/generate_makecode_native_pilot.cjs --check`: 1,241개 선언, 1,211개 매핑, 30개 보류; 전체 Registry membership, 기존 11개 보존 및 정렬된 데이터 생성 확인.
- `node tests/dev/makecode_native_pilot_regression.cjs /path/to/target.js`: 공식 target 해시 및 전체 1,241개 enum 값/상수/선택기 ID 대조, 1,211개 GIVE·SETBLOCK·SUMMON 공개 API의 Validator/Compiler 모의 Preview 결과 PASS. 보류 30개 + 범위 밖 4개 거부, 선택적 CLEAR 전체 삭제 방지, 직접 입력 Custom ID 유지 PASS.
- 과거 시험판의 [사용자 UI QA 결과](MAKECODE_NATIVE_ID_PILOT_KO.md#5-사용자-제공-qa-결과-2026-12-24) 4항목 PASS. BREAD, COOKIE, CREEPER, SAND는 당시 런타임 표에 없었으며 이번 확장 매핑에서 명령 ID 테스트가 통과했다. PIG 기존 매핑 유지.
- 실제 PXT 컴파일, 전체 매핑 적용 이후의 이미지 선택 및 실게임 명령 실행은 **미검증**. 기존 CBX QA 월드/UsedThis에서 대표 값의 정적 및 UI 확인을 먼저 진행한다. 실제 명령 실행은 별도 승인 단계까지 미룬다.
- 이전 GRANITE 미등록 테스트는 현재 더 이상 해당하지 않는다. 이번에는 보류 값 MUSHROOM14 또는 침대 색상, 완전 미등록 숫자 등을 사용하는 모의 검증으로 대체했다.

## 6. 다음 작업

1. 사용자에게 QA 시작 전 안내, 같은 UsedThis로 확장 갱신 여부 확인.
2. 기본 선택기 4종과 위 QA 대표 선택값을 확인. 원래 코드 유지.
3. 30개 보류값의 Education 지원/레거시 변환, 상태/데이터 보존 방식을 개별 검토.
4. Registry 도움말 누락 백로그 진행, 최종 통합 QA에서 대표 명령 실행 확인.

## 7. 사용자 후속 실게임 관찰 (2026-12-24)

아래는 사용자 직접 확인 보고이며 이 개발 세션에서 재실행한 검증은 아니다. 정확한 게임 버전, 시험 명령 문자열, 개별 데이터값과 표지판 종류는 미제공이므로 전체 커맨드/변형의 PASS로 확대하지 않는다.

| 항목 | 사용자 관찰 | 후속 처리 |
|---|---|---|
| 침대 | 색상별로 별도 ID가 제공되지 않는 게임 제약 | 단일 `minecraft:bed`는 Registry 직접 사용 가능. 색상별 MakeCode 상수를 무조건 같은 ID로 변환하지 않고 색상/데이터 보류 유지 |
| 빈 지도 / 채워진 지도 | 두 종류 구분 확인 | 기존 `EMPTY_MAP → minecraft:empty_map`, `MAP → minecraft:filled_map` 유지 |
| 빈 위치 지도 | 획득한 장소를 기준으로 지도에 해당 위치가 자동으로 들어가는 동작 확인 | 사용자 관찰 기록. `EMPTY_LOCATOR_MAP`의 정확한 명령 ID/data 및 일반 빈 지도와의 차이는 별도 검증 전까지 보류 |
| 표지판 | 사용자가 SETBLOCK 설치 성공 확인 (앞서 설치 안 된다는 관찰은 정정함) | GIVE용 item ID와 SETBLOCK용 block ID를 구분해 기존 매핑 유지. 시험한 정확한 ID/종류와 조건은 미확인, 모든 표지판으로 확대 금지 |

공식 참고: [Minecraft 지도 제작대 설명](https://www.minecraft.net/sv-se/article/block-week--cartography-table), [Bedrock GIVE 명령](https://learn.microsoft.com/en-us/minecraft/creator/commands/commands/give?view=minecraft-bedrock-stable), [Bedrock Block Enum](https://learn.microsoft.com/en-us/minecraft/creator/commands/enums/block?view=minecraft-bedrock-stable). 이 공식 Bedrock 자료와 별개로 Education에서의 사용자 관찰 범위를 유지한다.

이번 기록으로 1,211개 매핑/30개 보류 수치와 소스, 기존 QA 판정, Extension 버전은 변경하지 않는다.

## 8. 사용자 실게임 GIVE 지도 데이터값 확인 (2026-12-25)

사용자가 이전의 보류 이후 추가 테스트하여 `minecraft:filled_map`을 GIVE할 때의 데이터값별 결과를 직접 보고했다. 이 기록은 7절의 빈 위치 지도 관련 초기 관찰을 구체화·정정한다. 이번 테스트 대상은 `filled_map`이며 `EMPTY_LOCATOR_MAP` 상수나 `empty_map`의 데이터값까지 검증한 것은 아니다. 사용한 세부 게임 버전, 대상/수량 등 전체 명령 문자열은 미제공이다.

| GIVE data | 사용자 확인 결과 | 플레이어 위치 표시 |
|---:|---|---|
| 0 | GIVE로 받은 위치를 기준으로 지도 생성 | 없음 |
| 1 | GIVE로 받은 위치를 기준으로 지도 생성 | 없음 |
| 2 | GIVE로 받은 위치를 기준으로 지도 생성 | 있음 |
| 3 | 해양 탐험가 지도 확인(특정 위치가 표시되는 지도) | 미확인 |
| 4 이상 | 3부터 특정 위치 지도가 나온다는 사용자 설명은 있으나 값별 지도 종류/동작 결과는 미제공 | 미검증 |

0과 1의 다른 내부 의미까지 동일하다는 결론은 내리지 않는다. 해양 탐험가 지도의 목표 지역 또는 구조물 위치를 임의로 확정하지 않는다.

현행 `custom.ts`의 `Command.give`는 선택적 `count` 및 `data`를 받으며 `Command.giveData` reporter를 통해 정수값을 기존 GIVE AST/Compiler 경로에 전달한다. 따라서 ID는 기존 `MAP → minecraft:filled_map`으로 유지하고, 지도 데이터값은 기존 GIVE data 블록으로 지정하는 방식을 사용한다. 예: `give @s minecraft:filled_map 1 2` (입력 형식 예시, 사용자 실제 실행 문자열로 기록하지 않음).

`EMPTY_LOCATOR_MAP`은 별도의 데이터 확인 전까지 기존 보류를 유지한다. 이 세션에서 실게임 재실행을 하지 않았으며, 상수 매핑·PXT 버전·행동팩 변경은 없다.

<a id="qa-20261225"></a>

## 9. 지도·침대 1차 QA 및 바닐라 명령 유지 결정 (2026-12-25)

**결정** — `GIVE`는 아이템 ID와 data를 구분해 보존한다. `SETBLOCK`은 입력한 좌표·블록 ID·상태·처리 모드를 유지하고 바닐라 `setblock` 한 명령으로 출력한다. 색상을 맞추기 위해 다른 명령을 추가하거나 `CLONE`, `STRUCTURE`, 행동팩 전용 동작으로 바꾸지 않는다.

- 기준 소스는 `703ded3`, Extension `0.0.40`, MakeCode target `2.2.14`다. 사용자가 알려 준 게임 버전은 Education **26.34**, Bedrock **26.71**이다. 제공된 보고서 자체에는 클라이언트 버전 확인 기록이 없다.
- 근거는 사용자 직접 관찰과 제공된 `CBX-지도-QA-Education-Bedrock.md`, `CBX-침대-색상-QA-Education.md`다. Education 채팅 명령의 지급 결과를 정리했다. 이번 문서 갱신 중 게임을 재실행하지 않았다. Bedrock 26.71 실게임, 확장 경유 실행 및 침대 SETBLOCK은 미검증이다.
- 현재 [상수 원본](../registry/source/makecode/native_ids_2.2.14.json)은 **1,241개 중 1,211개 정적 매핑, 30개 보류**다. 보류 중 17개는 GIVE 변환 근거를 확보했다. 나머지 13개 중 칠판 3개는 SETBLOCK 대상에서 제외한다. 이후 현수막 1개의 바닥형 대응 근거도 확보했다(10절). 추가 조사 대상은 아이템 4개와 블록 5개다. 이번 기록으로 원본 매핑 상태를 변경하지 않았다.

### 9.1. Education GIVE 지도

`EMPTY_MAP`(395)과 `MAP`(358)의 기존 ID 매핑은 유지한다. `EMPTY_LOCATOR_MAP`(131467)은 `minecraft:empty_map`과 명시적 data `2`를 함께 전달해야 한다. `filled_map`의 data `2`는 이미 채워진 위치 표시 지도다.

| 아이템 ID | data | 결과 | 관찰 |
|---|---|---|---|
| `minecraft:empty_map` | 2 | PASS | 빈 위치 표시 지도 |
| `minecraft:filled_map` | 0, 1 | PASS | 지급 위치 기준 일반 지도, 플레이어 위치 표시 없음. 두 값의 내부 차이는 미확인 |
| `minecraft:filled_map` | 2 | PASS | 지급 위치 기준, 플레이어 위치 표시 있음 |
| `minecraft:filled_map` | 3, 4, 5 | PASS | 순서대로 해양 탐험가 지도, 삼림 대저택 지도, 보물 지도 |
| `minecraft:filled_map` | 6 | FAIL | 지도 데이터 오류. 아이콘 이름은 `map_locked`이나 실패 원인 및 잠금 동작은 미확인 |
| `minecraft:filled_map` | 7~11 | PASS | 순서대로 눈 덮인 마을, 타이가 마을, 평원 마을, 대초원 마을, 사막 마을 지도 |
| `minecraft:filled_map` | 12~14 | PASS | 정글 탐험가 지도, 늪 탐험가 지도, 체험판 탐험가 지도(게임 표기). 세 지도에서 표식 확인 |
| `minecraft:filled_map` | 15~22 | FAIL | 버려진 야영지 아이콘에 해당하는 8개 후보 모두 미지급 |
| `minecraft:filled_map` | 23~26 | FAIL | 고대 도시·폐광·사막 피라미드·따뜻한 바다 유적 후보 모두 미지급 |

`filled_map`만 집계하면 27개 값 중 14개 성공, 13개 실패다. 7~26은 값별 1회 실행했다. 15~26은 모두 “제공된 지도 데이터가 유효하지 않습니다”로 실패했고 빈 지도도 지급되지 않았다. [Bedrock 26.50 변경 기록](https://www.minecraft.net/en-us/article/minecraft--bedrock-edition-26-50-changelog)과 [26.30](https://github.com/Mojang/bedrock-samples/blob/v1.26.30.5/resource_pack/textures/item_texture.json)·[26.70](https://github.com/Mojang/bedrock-samples/blob/v1.26.70.3/resource_pack/textures/item_texture.json) 샘플에 비추어 버전 차이가 유력하다. 아이콘 순서만으로 Bedrock 명령의 성공이나 실패 원인을 확정하지 않는다.

### 9.2. Education GIVE 침대

`/give @s minecraft:bed 1 <data>`로 0~15를 각각 시험했다. **16개 모두 1개씩 지급됐으며 인벤토리 색상도 일치했다.** 표의 이름은 실제 한국어 표기다. MakeCode 값은 상수 원본과 대조했다.

| data | MakeCode 아이템 상수 | MakeCode 값 | 게임 표시명 |
|---:|---|---:|---|
| 0 | `BED_ITEM` | 355 | 하얀색 침대 |
| 1 | `ORANGE_BED` | 65891 | 주황색 침대 |
| 2 | `MAGENTA_BED` | 131427 | 자홍색 침대 |
| 3 | `LIGHT_BLUE_BED` | 196963 | 하늘색 침대 |
| 4 | `YELLOW_BED` | 262499 | 노란색 침대 |
| 5 | `LIME_BED` | 328035 | 연두색 침대 |
| 6 | `PINK_BED` | 393571 | 분홍색 침대 |
| 7 | `GRAY_BED` | 459107 | 회색 침대 |
| 8 | `LIGHT_GRAY_BED` | 524643 | 회백색 침대 |
| 9 | `CYAN_BED` | 590179 | 청록색 침대 |
| 10 | `PURPLE_BED` | 655715 | 보라색 침대 |
| 11 | `BLUE_BED` | 721251 | 파란색 침대 |
| 12 | `BROWN_BED` | 786787 | 갈색 침대 |
| 13 | `GREEN_BED` | 852323 | 초록색 침대 |
| 14 | `RED_BED` | 917859 | 빨간색 침대 |
| 15 | `BLACK_BED` | 983395 | 검은색 침대 |

이 16개에 한해 숫자값이 `355 + 65536 × data`와 일치한다. 다른 종류에 이 계산을 일괄 적용하지 않는다. 전체 상수값으로 조회하고 변환 결과를 [ItemStack](../src/ast/item.ts)의 `id`와 `data`에 분리한다. 특히 하얀색의 명시적 `0`과 입력 생략을 구분한다. ID만 받는 기존 선택기에서 색상 정보를 안내 없이 제거하지 않는다. CLEAR·REPLACEITEM·hasitem의 데이터 의미와 지원 여부는 별도 검증한다.

### 9.3. SETBLOCK과 안내 원칙

MakeCode **블록** 상수 `BED`(26)는 이미 `minecraft:bed`로 매핑돼 있다. [현재 Registry](../src/registry/block_state_registry.generated.ts)와 [공식 블록 목록](https://learn.microsoft.com/en-us/minecraft/creator/reference/content/vanillalistingsreference/blocks?view=minecraft-bedrock-stable)의 상태는 `direction`(0~3), `head_piece_bit`(머리 부분 여부), `occupied_bit`(사용 중 여부)다. [SETBLOCK 문법](https://learn.microsoft.com/en-us/minecraft/creator/commands/commands/setblock?view=minecraft-bedrock-stable)에 GIVE의 아이템 data 입력은 없으며 침대 상태에 `color`가 없다. 기본 색상, 한 번에 생성되는 부분, 방향별 설치 결과는 실게임에서 확인해야 한다.

다음은 **구현 예정**인 안내 기준이다.

- 도움말과 INFO에는 “침대는 SETBLOCK에서 색상을 지정할 수 없습니다. 방향과 머리 부분 여부 등을 블록 상태로 지정할 수 있습니다.”라고 안내한다.
- 일반 `BED` 선택에는 색상 손실 WARNING을 띄우지 않는다. 향후 실제 색상 선택 정보가 있는 경로에서만 “선택한 침대 색상은 SETBLOCK에 반영되지 않습니다.”라고 경고한다. 유효한 명령은 그대로 실행한다.
- 무효한 상태를 직접 입력하면 기존 상태 검증을 적용한다. 임의로 상태를 삭제하거나 아이템 data를 방향 값으로 해석하지 않는다. 커스텀 네임스페이스에 바닐라 침대 규칙을 일괄 적용하지 않는다.

### 9.4. 기존 QA 재사용 및 교육용 칠판 처리 (2026-12-25 보완)

[2026-12-10 실게임 결과](EDUCATION_COMMAND_RUNTIME_QA_PLAN_KO.md#L126-L138)와 [QA 원장](EDUCATION_COMMAND_RUNTIME_QA_CHECKLIST_KO.csv#L39-L43)에서 MakeCode 블록으로 실행한 SETBLOCK 5건의 통과를 확인했다. 기존 시험 환경은 안정판 QA 월드와 `UsedThis Integration QA 030`이다. 이번 조사에서 공통 동작을 일괄 재시험하지 않는다.

| 기존 케이스 | 확인한 동작 | 판정 |
|---|---|---|
| QA-03-001~004 | 기본 배치, replace, destroy, keep. keep은 기존 블록 유지와 빈칸 배치 모두 확인 | PASS |
| QA-03-005 | `qa3set`으로 오버월드 `14 202 31`에 참나무 원목을 배치하고 게임 `testforblock`으로 `pillar_axis="x"` 일치 확인. 시험 칸 원복 | PASS |

이 결과는 문자열 상태를 전달해 실제로 배치한 사례다. 원장과 해당 실행 기록에서 침대의 방향·머리 부분, 두 칸 유지 여부를 확인한 사례는 찾지 못했다. 26.34 또는 최신 확장판에서 이 사례를 재실행한 것으로 집계하지 않는다.

**교육용 칠판** — 사용자가 Education의 SETBLOCK 대상 목록에서 칠판을 찾을 수 없다고 확인했다. MakeCode의 `SLATE`(823), `POSTER`(66360), `BOARD`(131897)는 이번 SETBLOCK 매핑 및 크기별 설치 시험에서 제외한다. [현재 Registry](../src/registry/registry_lookup.generated.ts)의 `minecraft:chalkboard`는 엔티티 목록에만 있다. 이 ID를 블록으로 대입하거나 SUMMON 등으로 대체하지 않는다. 다른 명령의 지원 여부는 별도 판단한다. 선택 시 안내 문구 제안은 “교육용 칠판은 이 버전의 SETBLOCK 대상 목록에 없습니다.”이다. 이 문구는 아직 구현하지 않았다.

### 9.5. 다음 검증 순서

1. **매핑 추가 조사 9개** — 아이템 `ROSE_RED`, `CACTUS_GREEN`, `DANDELION_YELLOW`, `CLOWNFISH`는 현대 ID와의 동등성을 확인한다. 블록 `MUSHROOM0`, `MUSHROOM14`, `MUSHROOM15`는 표면 상태, `TALLGRASS`, `STONECUTTER`는 종류·레거시 ID를 확인한다. `BANNER`는 10~11절의 근거로 바닥형 ID 매핑 구현 및 확장 경유 검증 단계에서 확인한다.
2. **침대 고유 동작만 필요시 확인** — `BED`는 이미 매핑돼 있으므로 위 9개에 포함하지 않는다. 기존 `CBX QA` 월드에서 기본 배치 시 남는 부분 수, 기본 색상·방향, `direction`과 `head_piece_bit` 지정 시 두 부분의 연결·유지를 확인한다. 명령의 성공 응답과 실제 설치 결과를 구분한다. 색상 16종과 공통 상태 전달은 반복하지 않는다.
3. **구현 후 확장 QA** — 사용자가 지정한 기존 `UsedThis` 프로젝트를 사용한다. 1,211개 기존 매핑의 자동 회귀 검사와 대표 인게임 결과를 분리한다. 침대 0·11·14·15, 빈 위치 표시 지도 2, 일반 아이템을 대조한다. 자동 data와 사용자 입력이 충돌할 때의 처리 규칙을 정하고 생략·명시적 0·수량·컴포넌트 보존을 검사한다. JavaScript ↔ Blocks, Preview 명령문, 실제 실행, 한국어·영어 도움말과 진단을 각각 확인한다. 침대 SETBLOCK은 입력 한 건당 같은 명령 한 건이 출력되는지 검사한다.
4. **버전 비교** — Bedrock 26.71에서 지도 6과 15~26을 별도 시험하고 Education 업데이트 시 재검증한다. 실게임 QA 시작 전 사용자에게 알리고 시험 후 변경한 구역과 시험용 아이템만 정리한다.

## 10. 현수막 QA 및 맵핑 근거 (2026-12-26)

사용자가 제공한 `CBX-현수막-QA-Education.md`를 근거로 한다. 보고서에는 기존 Minecraft Education 월드와 `UseThis` 프로젝트로 시험했다고 기록되어 있다(프로젝트 지침의 표기는 `UsedThis`). 게임 버전 번호는 보고서에 기록되지 않았다. 앞서 사용자가 확인한 Education 26.34를 참고하되 이번 시험의 버전 재검증으로 간주하지 않는다. 이번 문서 갱신 중 실게임을 재실행하지 않았다.

### 10.1. 기본 MakeCode 및 SETBLOCK

| 경로 | 조건·입력 | 관찰 결과 | 판정 |
|---|---|---|---|
| 기본 MakeCode | `blocks.place(BANNER, pos(2, 0, 0))`, 아래 돌 받침, 인접 벽 없음 | `-387 105 305`: `minecraft:standing_banner`, `ground_sign_direction=0` 조회 일치. 벽면형 조회 불일치. 무늬 없는 검은색이 유지됨 | PASS |
| 기본 MakeCode | 같은 좌표, 아래 공기, −Z 돌 지지대 | 파괴 입자와 떨어지는 현수막 관찰. 조회 시 공기, 탈락 직전 ID·방향 미확인 | FAIL |
| 바닐라 SETBLOCK | `/setblock ~3 ~-1 ~1 minecraft:standing_banner ["ground_sign_direction"=0] keep`, 아래 돌 받침 | `-386 104 306`: 설치 응답, ID·상태 조회 일치 및 유지, 무늬 없는 검은색 | PASS |
| 바닐라 SETBLOCK | `/setblock ~3 ~-1 ~1 minecraft:wall_banner ["facing_direction"=3] keep`, 아래 공기, −Z 돌 지지대 | 같은 시험 칸에서 설치 응답, ID·상태 조회 일치 및 벽에 걸린 검은색 유지 | PASS |

기본 MakeCode는 Blocks에서 검은 현수막 아이콘을 표시하고 JavaScript 왕복에서 `BANNER`와 `pos(2, 0, 0)`을 유지했다. 컴파일 오류가 없었다. 게임의 상태 자동완성에는 색상이나 무늬 키가 없었다. A 1 PASS/1 FAIL, B 2 PASS/0 FAIL이다. 임시 이벤트와 시험 칸·지지대를 원복하고 사용자가 인벤토리 정리를 완료했다.

`Block.Banner`(`BANNER`, 897)의 **바닥 설치 ID 매핑 후보는 `minecraft:standing_banner`로 확인됐다.** 설치 상태 0의 명시적 명령까지 기존 기본 설치 결과와 일치했다. 벽면 조건 실패는 기본 선택기가 벽면 현수막을 자동으로 설치하는 증거가 없음을 보여 준다. 탈락 전 ID까지 확정하지 않는다. 벽면형은 별도 Registry 블록 `minecraft:wall_banner`로 선택한다.

상태 없는 `SETBLOCK ... minecraft:standing_banner`의 기본 방향까지 후속 QA에서 0으로 확인했다(11절). 검증된 바닥형 매핑에 기본 상태를 자동 삽입할 필요가 없다. 사용자가 명시한 유효한 상태를 덮어쓰지 않는다. SETBLOCK은 입력 한 건당 바닐라 SETBLOCK 한 건을 출력하고 CLONE·STRUCTURE로 대체하지 않는다. 색상 및 무늬 지정 제한은 도움말과 INFO로 안내한다. 실제 선택 정보 손실이 있을 때만 WARNING을 고려한다.

공식 근거: [Bedrock 26.30 블록 정의](https://github.com/Mojang/bedrock-samples/blob/v1.26.30.5/metadata/vanilladata_modules/mojang-blocks.json), [SETBLOCK](https://learn.microsoft.com/en-us/minecraft/creator/commands/commands/setblock?view=minecraft-bedrock-stable).

### 10.2. GIVE 현수막 색상

`/give @s minecraft:banner 1 <data>`의 0~15 전체 지급 16 PASS/0 FAIL. 실제 색상과 한국어 표시명이 예상과 일치한다. 침대와 색상 순서가 반대이므로 동일한 색상 인덱스를 공통 적용하지 않는다.

| data | 게임 표시명 |
|---:|---|
| 0 | 검은색 현수막 |
| 1 | 빨간색 현수막 |
| 2 | 초록색 현수막 |
| 3 | 갈색 현수막 |
| 4 | 파란색 현수막 |
| 5 | 보라색 현수막 |
| 6 | 청록색 현수막 |
| 7 | 회백색 현수막 |
| 8 | 회색 현수막 |
| 9 | 분홍색 현수막 |
| 10 | 연두색 현수막 |
| 11 | 노란색 현수막 |
| 12 | 하늘색 현수막 |
| 13 | 자홍색 현수막 |
| 14 | 주황색 현수막 |
| 15 | 하얀색 현수막 |

공식 제작 레시피: [검은색(data 0)](https://github.com/Mojang/bedrock-samples/blob/v1.26.30.5/behavior_pack/recipes/black_banner.json), [하얀색(data 15)](https://github.com/Mojang/bedrock-samples/blob/v1.26.30.5/behavior_pack/recipes/white_banner.json). 이 현수막 16값은 기존 `minecraft:banner` 아이템의 변형으로 기록한다. 새로운 MakeCode 기본 아이템 상수 16개로 집계하지 않는다.

### 10.3. 진행 상태

- 현행 소스는 1,241개 중 1,211개 매핑, 30개 보류 그대로다.
- 보류 30개 중 변환 근거 확보 18개(지도 1, 침대 16, 현수막 블록 1), SETBLOCK 대상 제외 3개(교육용 칠판), 추가 조사 9개다.
- 현수막 QA 집계는 A·B·C 합계 19 PASS/1 FAIL이다. 기본 MakeCode/바닐라 시험이며 변경된 확장 Adapter 또는 Compiler를 통한 시험은 아직 진행하지 않았다. 상태 생략 결과는 후속 QA를 기록한 11절을 참조한다. 예외 조건과 확장 경유 확인 범위는 별도로 유지한다.
- 이번 기록에는 TypeScript, Registry 소스, PXT 버전 또는 행동팩 변경이 없다.

## 11. 현수막·표지판 상태 생략 및 설치 종류 QA (2026-12-26)

사용자 제공 `CBX-현수막-표지판-기본방향-QA-Education.md`의 결과다. 기존 Education 월드 및 게임 내 표시명 `UseThis`에서 시험했다. 이 보고서에도 클라이언트 버전 번호는 명시되지 않았다. 이전 사용자 확인 버전인 26.34를 이번 실행에서 재확인한 것으로 기록하지 않는다. 이번 문서 작업에서는 게임을 실행하지 않았다.

### 11.1. 바닐라 명령 및 기본 MakeCode 대조

시험 칸은 P=(-386,85,306), Q=(-384,85,306)이다. 바닥형은 아래 돌 받침, 벽면형은 아래 공기와 −Z 돌 지지대를 사용했다. 바닐라 SETBLOCK은 모든 설치 시도에서 “블록 설치됨”을 반환했다. 유지 및 상태는 이후 조회로 별도 확인했다.

| 케이스 | 배치 조건 | 실제 조회·관찰 | 판정 |
|---|---|---|---|
| A1 | `standing_banner`, 상태 생략 | ID 일치, `ground_sign_direction=0`, 유지 | PASS |
| A2 | `standing_sign`, 상태 생략 | ID 일치, `ground_sign_direction=0`, 유지 | PASS |
| A3-1 | `standing_banner`, 명시 0 | ID·방향 일치, 유지 | PASS |
| A3-2 | `standing_sign`, 명시 0 | ID·방향 일치, 유지 | PASS |
| B1-1 | `wall_banner`, `facing_direction=3`, keep | ID·방향 일치, 유지 | PASS |
| B1-2 | `wall_sign`, `facing_direction=3`, keep | ID·방향 일치, 유지 | PASS |
| B2-1 | `wall_banner`, 상태 생략, keep | 설치 응답 뒤 탈락, 검은 현수막 드롭. 조회 시 공기. 탈락 전 상태 미확인 | FAIL(유지) |
| B2-2 | `wall_sign`, 상태 생략, keep | ID 및 유지 확인, 3 불일치, 0 일치 | MIXED(ID·유지 PASS, 명시 3 재현 FAIL) |
| C1 | 기본 `blocks.place(OAK_SIGN, pos(2, 0, 0))`, 바닥 | 바닥형 ID·방향 0 일치, 벽면형 불일치, 유지 | PASS |
| C2 | 같은 기본 OAK_SIGN, 아래 공기 및 −Z 벽 | 바닥형 ID·방향 0 일치, 벽면형 불일치, 유지. 같은 조건의 바닐라 바닥형 생략 설치도 동일 | PASS |

10개 케이스는 **8 PASS, 1 FAIL, 1 MIXED**로 정리한다. B2-2의 기본 상태 발견은 성공이지만 명시형 3과 동일하다는 비교는 실패했다. C2의 PASS는 바닥형 ID 매핑과 같은 동작이 관찰됐다는 의미다. 벽면형 설치 성공으로 집계하지 않는다.

추가 대조에서 벽면 현수막은 수평 네 면을 동시에 돌로 지지한 조건과 바로 위까지 돌로 지지한 조건 모두 상태 생략 설치 직후 사라졌다. 아래는 계속 공기였다. 탈락 전 방향이 0이었다거나 모든 벽 지지 조건에서 실패한다는 결론은 내리지 않는다. 벽면 표지판의 상태 0은 조회로 확인했으나 시각적인 면 방향과 장기 유지(재접속·이웃 갱신)는 미검증이다.

기본 OAK_SIGN의 JavaScript ↔ Blocks 왕복은 PASS다. 상수와 좌표가 유지됐다. BANNER의 기본 MakeCode 결과는 10절 이전 시험을 재사용했다. GIVE 16색과 공통 SETBLOCK QA는 반복하지 않았다. 임시 이벤트만 삭제하고 원래 Code Builder 구성을 재실행했다. 변경 칸과 유리는 원복 응답과 화면으로 확인했으며 시험 아이템을 정리했다. 철거 이후 별도 일괄 조회는 새 응답이 없어 미검증이고 초기 시야 각도는 복원하지 못했다.

### 11.2. 확장 설계 판정 및 후속 구현

- `Block.Banner` / `BANNER`(897)는 `minecraft:standing_banner`의 단일 ID로 매핑할 근거를 확보했다. 관측된 바닥 기본 방향을 보존하기 위해 추가 상태를 강제로 삽입할 필요가 없다. 원본 매핑 데이터의 현재 상태는 pending이다.
- `Block.OakSign` / `OAK_SIGN`(899)은 기존 `minecraft:standing_sign` 매핑을 그대로 유지한다. 아래가 공기인 벽 조건에서도 관측상 바닥형이므로 주변 벽을 이유로 `wall_sign`으로 바꾸지 않는다. 다른 목재 표지판의 기본 상태 전부를 검증한 것은 아니다.
- 벽면형 `minecraft:wall_banner`, `minecraft:wall_sign`은 기존 별도 Registry 항목으로 유지한다. 상태 생략을 허용하는 바닐라 문법과 사용자가 입력한 유효한 상태를 보존한다. 자동으로 방향 3을 삽입하지 않는다. 상태 생략 시 벽에 맞지 않는 방향이나 설치 직후 탈락 가능성이 있음을 도움말로 설명하고, 적절한 수평 `facing_direction` 및 지지대를 지정하도록 안내한다. 경고 구현 여부와 표시 범위는 후속 작업에서 검토하며 명령 실행을 차단하지 않는다.
- 상태 생략과 명시적 상태는 AST/Compiler에서 기존 의미대로 유지한다. 바닥·벽 설치의 자동 ID 변경, CLONE·STRUCTURE 변환, 행동팩 의존성 추가는 하지 않는다.
- 이번 문서는 바닐라 게임 채팅과 기본 MakeCode API의 실게임 결과를 기록한다. CBX 확장 맵핑 구현·Preview·컴파일·실행은 별도 검증 대상이다. 기존 1,211/1,241 매핑 및 보류 30개에 변동은 없다. 근거 확보 18개, SETBLOCK 대상 제외 3개, 추가 조사 9개를 유지한다.

## 12. 나머지 9개 공식 자료 조사 (2026-12-26)

현재 Extension 0.0.40 및 MakeCode target 2.2.14의 [상수 원본](../registry/source/makecode/native_ids_2.2.14.json)과 [블록 상태 Registry](../src/registry/block_state_registry.generated.ts)를 대조했다. 아래는 **공식 Bedrock 자료 기반 후보**이며 Education 26.34에서의 명령 및 기본 MakeCode 설치·지급은 아직 미검증이다. 기존 pending 9행과 매핑 1,211개는 유지한다. 모든 종류에 숫자 데이터 분해 또는 별칭 허용을 일괄 적용하지 않는다.

| MakeCode 상수 | 값 | 현대 명령 ID 후보 | 필요한 상태 | 근거 |
|---|---:|---|---|---|
| `ROSE_RED` | 65887 | `minecraft:red_dye` | — | 레거시 dye data 1 → 현대 빨간색 염료 |
| `CACTUS_GREEN` | 131423 | `minecraft:green_dye` | — | 레거시 dye data 2 → 현대 초록색 염료 |
| `DANDELION_YELLOW` | 721247 | `minecraft:yellow_dye` | — | 레거시 dye data 11 → 현대 노란색 염료 |
| `CLOWNFISH` | 461 | `minecraft:tropical_fish` | — | 공식 직렬화 이름 item.clownfish → 열대어 |
| `MUSHROOM0` | 99 | `minecraft:brown_mushroom_block` | `huge_mushroom_bits=0` | 레거시 aux 대응 |
| `MUSHROOM14` | 917603 | `minecraft:brown_mushroom_block` | `huge_mushroom_bits=14` | 레거시 aux 대응 |
| `MUSHROOM15` | 983139 | `minecraft:mushroom_stem` | `huge_mushroom_bits=15` | 줄기 분리 후 현대 ID 대응 |
| `TALLGRASS` | 65567 | `minecraft:short_grass` | — | 레거시 tallgrass:1과 현대 잔디 ID 대응 |
| `STONECUTTER` | 245 | `minecraft:stonecutter_block (비교 후보)` | 미확인 | 구형 stonecutter와 별도 ID였으므로 동등성 미확인 |

### 12.1. 레거시 아이템 4개

[Mojang 1.20.80.5](https://github.com/Mojang/bedrock-samples/tree/v1.20.80.5)와 [26.30.5](https://github.com/Mojang/bedrock-samples/tree/v1.26.30.5)의 빨강·초록·노랑 콘크리트 가루 제작 레시피를 대조했다. 같은 색상 레시피에서 레거시 `minecraft:dye` data 1·2·11이 각각 `minecraft:red_dye`, `minecraft:green_dye`, `minecraft:yellow_dye`로 대응한다.

- 빨강: [구형](https://github.com/Mojang/bedrock-samples/blob/v1.20.80.5/behavior_pack/recipes/red_concrete_powder.json) / [현대](https://github.com/Mojang/bedrock-samples/blob/v1.26.30.5/behavior_pack/recipes/red_concrete_powder.json)
- 초록: [구형](https://github.com/Mojang/bedrock-samples/blob/v1.20.80.5/behavior_pack/recipes/green_concrete_powder.json) / [현대](https://github.com/Mojang/bedrock-samples/blob/v1.26.30.5/behavior_pack/recipes/green_concrete_powder.json)
- 노랑: [구형](https://github.com/Mojang/bedrock-samples/blob/v1.20.80.5/behavior_pack/recipes/yellow_concrete_powder.json) / [현대](https://github.com/Mojang/bedrock-samples/blob/v1.26.30.5/behavior_pack/recipes/yellow_concrete_powder.json)

26.30.5의 [공식 아이템 목록](https://github.com/Mojang/bedrock-samples/blob/v1.26.30.5/metadata/vanilladata_modules/mojang-items.json)에서 `minecraft:tropical_fish`의 serialization_id(게임 내부 저장·표기용 식별자)는 `item.clownfish`다. [영어](https://github.com/Mojang/bedrock-samples/blob/v1.26.30.5/resource_pack/texts/en_US.lang)와 [한국어](https://github.com/Mojang/bedrock-samples/blob/v1.26.30.5/resource_pack/texts/ko_KR.lang)에서 같은 키의 표시명은 Tropical Fish/열대어다. 먹는 아이템으로 비교하고 열대어 엔티티나 스폰 알로 바꾸지 않는다.

이 4개는 기존 RED_DYE, GREEN_DYE, YELLOW_DYE, TROPICAL_FISH_ITEM과 동일한 문자열 ID로 합쳐지는 의도적 별칭 후보다. MakeCode의 기본 지급 결과와 바닐라 명령 결과가 동일한지 확인하고 해당 조합만 별칭 예외 처리한다. 신형 ID의 기존 매핑은 보존한다.

### 12.2. 버섯 블록 3개

[Microsoft 공식 Aux Value 대응표](https://learn.microsoft.com/en-us/minecraft/creator/reference/content/blockreference/examples/auxvaluetoblockstatemap?view=minecraft-bedrock-stable)에서 brown_mushroom_block의 이전 data 0·14·15에 대응하는 ID와 상태를 확인했다. [Bedrock 1.21.40 정식 변경 기록](https://feedback.minecraft.net/hc/en-us/articles/31222183227149-Minecraft-Bedrock-Edition-1-21-40-Bundles-of-Bravery)은 버섯 자루가 독립 ID로 분리됐음을 명시한다. [26.30.5 공식 블록 목록](https://github.com/Mojang/bedrock-samples/blob/v1.26.30.5/metadata/vanilladata_modules/mojang-blocks.json)과 기존 Registry 모두 brown_mushroom_block 및 mushroom_stem의 huge_mushroom_bits를 제공한다.

MUSHROOM0/14는 ID가 같아 상태를 버리면 구별할 수 없다. MUSHROOM15도 15 상태를 보존해야 하는 후보로 관리한다. 상태를 생략했을 때 실제 기본 값과 일치하는지 별도 검증하고 필요한 값만 보존한다. 기존 AST의 blockStates 경로를 우선 활용하고, 명시한 유효 상태를 안내 없이 덮어쓰지 않는다.

### 12.3. 잔디 및 석재 절단기

[Bedrock 1.21 변경 기록](https://www.minecraft.net/en-us/article/minecraft-1-21-bedrock-changelog)은 이전 tallgrass의 short_grass/fern 분리를 명시한다. Aux 대응표의 tallgrass:1(종류 tall), MakeCode 값 65567과 표시 이름 Grass, 최신 블록 목록의 short_grass를 근거로 TALLGRASS → short_grass를 검증한다. SHORT_GRASS(954)의 기존 매핑과 단일 ID가 될 수 있다. 두 칸 키 큰 잔디 tall_grass와 구분한다.

[1.20.80.5 블록 목록](https://github.com/Mojang/bedrock-samples/blob/v1.20.80.5/metadata/vanilladata_modules/mojang-blocks.json)은 구형 stonecutter(상태 없음)와 stonecutter_block(방향 상태 보유)를 별도 항목으로 나열했다. 26.30.5 및 26.70.3의 블록 목록에는 stonecutter_block만 있다. MakeCode STONECUTTER(245)와 이미 매핑된 STONECUTTER_BLOCK(708)도 서로 다른 값이다. 구형 선택기가 현재 Education에서 신형 도구를 설치하는지, 별도 구형 블록을 설치하는지, 실제 배치에 실패하는지 검증한다. 동등성이 확인되기 전 자동 변환을 확정하지 않는다.

### 12.4. 다음 QA 계획

- 기존 CBX QA 월드와 UsedThis 프로젝트만 사용하고 버전·실제 입력·결과를 기록한다. 기존 프로젝트와 시험 칸·아이템을 보존한다. 네이티브 기본 API와 바닐라 채팅 명령의 결과를 먼저 비교한다. CBX 확장 수정 후의 QA는 별도다.
- 아이템별 기본 `mobs.give`와 `/give @s <현대 ID> 1`을 비교한다. 혼자 있는 시험 환경에서 공식 기본 선택자 NEAREST_PLAYER가 자신인지 확인하고 사용한다. 아이템 이름·외형뿐 아니라 가능하면 동일 스택으로 합쳐지는지 확인한다. 기본 지급 실패를 현대 ID 성공으로 대체하여 PASS를 선언하지 않는다.
- 버섯은 각각 기본 `blocks.place`와 아래 바닐라 SETBLOCK을 별도 빈칸에서 비교한다. ID·상태 조회 및 표면 외형 기록. 상태 생략형도 검증하여 자동 기본 상태 삽입 필요 여부를 판단한다.

```mcfunction
/setblock ~2 ~ ~ minecraft:brown_mushroom_block ["huge_mushroom_bits"=0]
/setblock ~4 ~ ~ minecraft:brown_mushroom_block ["huge_mushroom_bits"=14]
/setblock ~6 ~ ~ minecraft:mushroom_stem ["huge_mushroom_bits"=15]
```

각 위치를 실행 전 확인하고 실제 절대 좌표를 기록한다. 명령 응답과 유지·조회 결과를 구분한다. 관련 기존 매핑 RED_MUSHROOM_BLOCK(14가 인코딩된 값)의 기본 상태 의미도 회귀 QA에서 대표 사례로 확인한다.

- 잔디는 적합한 흙/잔디 받침 위에 기본 TALLGRASS, 기본 SHORT_GRASS, 바닐라 short_grass를 각각 설치한다. ID 및 한 칸 높이와 유지 여부를 비교한다.
- 석재 절단기는 구형/신형 MakeCode 상수, 바닐라 stonecutter_block, 가능하다면 바닐라 stonecutter ID의 자동완성 및 실행을 비교한다. 구형 명령이 게임에서 거절되면 오류를 그대로 기록한다. 두 블록이 설치되고 실제 ID·상태·기능이 일치할 경우에만 별칭을 제안한다.
- 공식 문법: [GIVE API](https://minecraft.makecode.com/reference/mobs/give), [PLACE API](https://minecraft.makecode.com/reference/blocks/place), [SETBLOCK](https://learn.microsoft.com/en-us/minecraft/creator/commands/commands/setblock?view=minecraft-bedrock-stable), [TESTFORBLOCK](https://learn.microsoft.com/en-us/minecraft/creator/commands/commands/testforblock?view=minecraft-bedrock-stable).

8개는 공식 대응 후보를 확보했고 석재 절단기는 동등성 확인이 필요하다. 9개 모두 Education 실게임 검증 전이므로 기존 18개 실게임 변환 근거 확보 수치와 구현 상태를 변경하지 않는다. PXT 버전 및 행동팩도 변경하지 않는다.
