# MakeCode 기본 선택기 전체 상수 분석 및 명령 ID 매핑

- 기록일: 2026-12-24
- 대상: Minecraft Education MakeCode target **2.2.14** (PXT 13.2.21), Extension **0.0.40 유지**
- 기준 저장소: `crosschang/command_block_coding`, 사용자 버전 변경 커밋 `c09c5c0`
- 상태: 전체 선언 분석, 1,211개 ID 정적 매핑/모의 커맨드 경로 PASS, 30개 보류
- 기존 시험판 사용자 제공 UI QA PASS. 확장된 전체 매핑의 실제 MakeCode 컴파일/게임 실행은 미검증.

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
| 블록 | SLATE, POSTER, BOARD | Education 전용 칠판 변형, Bedrock Registry만으로 검증 불가 |
| 블록 | BANNER | 색상 및 설치 방향 의미 보존 필요 |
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
