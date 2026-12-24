# MakeCode 기본 선택 블록 → 커맨드 ID 변환 시험판

> **과거 시험판 기록.** 후속 매핑과 현재 QA는 [MAKECODE_NATIVE_ID_CATALOG_KO.md](MAKECODE_NATIVE_ID_CATALOG_KO.md)를 참조한다. 아래 11개 매핑 및 미등록 GRANITE 시험은 당시 0.0.39 소스 기준이다. 후속 매핑에서는 GRANITE가 지원되므로 아래의 기존 오류 시험을 그대로 사용하지 않는다.

- 기록일: 2026-12-24
- Extension: `command_block_coding` (기존 `pxt.json.version` 0.0.39 유지)
- 시험 대상 Minecraft Education MakeCode target: **2.2.14** (PXT 13.2.21)
- 상태: 대표 매핑 구현 및 정적/모의 검증 완료. 이후 0.0.40에서 사용자 제공 MakeCode UI 및 JS↔Blocks 검증 결과 4종 PASS, **실제 명령 실행은 미검증**.
- 전체 Registry 도움말 누락은 별도 [백로그](REGISTRY_BLOCK_HELP_BACKLOG_KO.md) 유지.

## 1. 목표와 범위

기존 MakeCode 기본 아이콘 선택기를 재사용한다. 기본 선택 블록은 숫자를 반환하므로 해당 숫자를 우리 확장이 요구하는 문자열 ID로 변환하는 연결용 블록을 추가한다. 기존 커맨드의 입력 타입, Custom ID, Registry, AST, Validator, Compiler 및 행동팩은 변경하지 않는다. 기본 선택기는 전체 목록을 표시하지만 **시험판 변환표는 아래 11개만 지원**한다.

| 카테고리 | 새로운 블록 | 기본 선택기 | 반환 타입 |
|---|---|---|---|
| ITEM ID | MakeCode 아이템 ID | `minecraftItem` / `blocks.item` | string |
| BLOCK ID | MakeCode 블록 ID | `minecraftBlock` / `blocks.block` | BlockValue |
| ENTITY ID | MakeCode 동물 ID | `minecraftAnimal` / `mobs.animal` | EntityValue |
| ENTITY ID | MakeCode 몬스터 ID | `minecraftMonster` / `mobs.monster` | EntityValue |

각 카테고리에서 **직접 입력 → MakeCode → Registry** 순서로 표시하도록 그룹 순서를 지정한다. 긴 Registry 목록 아래에서 기본 선택기를 찾을 필요가 없도록 MakeCode 그룹을 Registry 앞에 배치한다. 한국어·영어·일본어 블록 설명을 제공한다. 기본 선택기의 첫 항목(IRON_SHOVEL, GRASS, CHICKEN, ZOMBIE)도 변환표에 포함했다. 실제 기본 그림과 선택기 렌더링은 QA에서 확인한다.

## 2. 매핑 원본

[MakeCode 2.2.14 공식 target.js](https://cdn.makecode.com/blob/8409769c048943ae2666f2308ee25f13491a425c/target.js)에서 `bundledpkgs.core`의 `enums.d.ts`, `constants.ts`, `fieldeditors.ts`, `sims.d.ts` 확인. [공식 target 소스 커밋](https://github.com/microsoft/pxt-minecraft/commit/767e0fb058361b4bd63550eff6a70d96c762fa56). 스냅샷 SHA-256과 매핑은 `registry/source/makecode/native_id_pilot_2.2.14.json`에 기록한다. 문자열 ID는 현재 프로젝트의 해당 종류 Registry와 대조했다. Registry에 존재하는 것과 게임에서 실제 실행되는 것은 구분한다.

| 종류 | MakeCode 상수 | 값 | 명령 ID |
|---|---|---:|---|
| item | IRON_SHOVEL | 256 | minecraft:iron_shovel |
| item | DIAMOND | 264 | minecraft:diamond |
| item | NETHERITE_SWORD | 798 | minecraft:netherite_sword |
| block | GRASS | 2 | minecraft:grass_block |
| block | STONE | 1 | minecraft:stone |
| block | STICKY_PISTON | 29 | minecraft:sticky_piston |
| animal | CHICKEN | 10 | minecraft:chicken |
| animal | PIG | 12 | minecraft:pig |
| animal | COPPER_GOLEM | 147 | minecraft:copper_golem |
| monster | ZOMBIE | 32 | minecraft:zombie |
| monster | SKELETON | 34 | minecraft:skeleton |

숫자 종류별로 명시적 변환하며, Bedrock 내부 숫자 ID와 동일하다고 가정하지 않는다. 숫자의 하위 비트를 자르거나 이름을 추측하거나 미등록 값을 공기/빈 문자열/기본 아이템으로 치환하지 않는다. 미등록 값은 `NATIVE_ID_UNMAPPED` 구조 오류를 알리고 ID 검증에서 거부되는 비어 있지 않은 토큰을 전달한다. 특히 옵션형 CLEAR의 아이템이 통째로 누락되지 않게 방어한다. MakeCode 숫자 입력의 특성상 변수나 다른 숫자 블록 연결은 가능하며, 동일한 숫자가 다른 종류에 존재하면 원래 선택 블록을 런타임에서 구분할 수 없다. 배열 전체 매핑 또는 블록 상태/데이터 변환은 아직 구현하지 않는다.

## 3. 구현 및 검증

- `src/registry/makecode_native_pilot.generated.ts`: 데이터 원본 기반 종류별 조회 함수.
- `src/registry/makecode_native_pilot.ts`: 미등록 값 거부 및 현지화된 오류.
- 기존 세 Library의 공개 변환 블록 4개 추가, 신규 블록 ID만 부여.
- `pxt.json.files`에 TS 2개 등록. 기존 버전과 행동팩 변경 없음.
- `node tools/generate_makecode_native_pilot.cjs --check`
- `node tests/dev/makecode_native_pilot_regression.cjs [공식 target.js 경로]`
  - 공식 파일 SHA-256, 상수/enum 값, 선택기 ID 대조.
  - 11개 ID에 대한 실제 공개 GIVE/SETBLOCK/SUMMON 함수의 모의 Preview, 기존 Validator 및 Compiler 결과 확인.
  - 미등록 4종류, GRANITE(65537)의 상태값 손실 방지, 미등록 CLEAR의 전체 삭제 방지, 직접 입력 Custom ID 유지 확인.
  - 모의 환경은 FunctionFile 캡처와 게임 실행 계층을 대체한다. 실제 브릿지·실게임·PXT 블록 변환 검증을 의미하지 않는다.
- 기존 Registry 라벨, 블록 현지화, 블록 상태 안내 회귀 테스트 및 Registry 동기화 체크 통과.

## 4. 다음 QA (사용자에게 알린 후 진행)

기존 **CBX QA** 월드와 **UsedThis** 프로젝트만 사용한다. 새 월드/프로젝트 또는 복제본 생성 금지. 기존 JavaScript는 유지한다. 확장이 시험 대상 코드로 실제 업데이트되었는지 먼저 확인한다. 버전 번호는 사용자만 변경하고 필요한 경우 갱신을 요청한다.

1. ITEM ID / BLOCK ID / ENTITY ID의 MakeCode 그룹과 한국어 도움말 확인.
2. 각 변환 블록의 기본 아이콘 선택기가 실제 MakeCode 기본 블록과 동일한지, 분리/교체 가능한지 확인.
3. 기존 코드에 아래와 같은 채팅 테스트를 추가한 뒤 JavaScript → Blocks 변환. 선택기의 값/그림/연결 확인. 다시 JavaScript로 전환해 호출과 상수가 보존되는지 확인.
4. 안전한 시험 위치에서 실행하여 아이템 지급·블록 설치·소환 결과 및 오류 로그를 확인. 시험 후 설치 블록과 소환된 시험 엔티티 등 정리. 기본 명령과 기존 Registry/직접 입력도 회귀 확인.
5. 결과를 판정별로 기록한다. Copper Golem의 실제 게임 지원 여부는 별도 기록(Registry/숫자 매핑 성공만으로 지원 단정 금지). 미등록 선택기가 보이는 것은 시험 범위상 의도한 것으로, 실행 시 거부되어야 한다.
6. 시험판의 합격 후에만 전체 매핑, 변형 블록 및 기존 입력부 재사용을 추진한다.

```typescript
player.onChat("native_item", function () {
    Command.give(MCFunctionFields.self(MCFunctionFields.noSelectorCondition()),
        MCFunctionItemLibrary.fromMakeCodeItem(blocks.item(DIAMOND)))
})
player.onChat("native_block", function () {
    Command.setblock(MCFunctionPositionFields.relative(2, 0, 0),
        MCFunctionBlockLibrary.fromMakeCodeBlock(blocks.block(STICKY_PISTON)))
})
player.onChat("native_animal", function () {
    Command.summon(MCFunctionEntityLibrary.fromMakeCodeAnimal(mobs.animal(PIG)))
})
player.onChat("native_monster", function () {
    Command.summon(MCFunctionEntityLibrary.fromMakeCodeMonster(mobs.monster(ZOMBIE)))
})
player.onChat("native_unmapped", function () {
    Command.setblock(MCFunctionPositionFields.relative(2, 0, 0),
        MCFunctionBlockLibrary.fromMakeCodeBlock(blocks.block(GRANITE)))
})
```

위 코드는 시험 제안이다. 게임에서 수행한 JavaScript/Blocks 결과가 아니며, 소환 시험은 다른 플레이어와 떨어진 안전한 QA 구역에서 수행한다. `native_unmapped`은 실제 설치가 일어나면 FAIL이다.

## 5. 사용자 제공 QA 결과 (2026-12-24)

기존 UsedThis의 확장 갱신 및 화면 검증 후 전달받은 QA 결과를 기록한다. 이미지 제공 결과이며 이 개발 대화에서 직접 게임을 조작한 결과는 아니다.

| 항목 | 결과 | 확인 내용 |
|---|---|---|
| ID 카테고리 및 선택기 위치 | PASS | 아이템 / 엔티티 / 블록 ID, 선택기 4종 Registry 위 표시 |
| 이미지 및 연결 | PASS | BREAD → GIVE, PIG·CREEPER → SUMMON, SAND → SETBLOCK |
| JavaScript ↔ Blocks | PASS | BREAD·PIG·CREEPER·SAND 보존, JS에서 COOKIE로 변경 시 쿠키 표시 |
| 기존 코드 보존 | PASS | 임시 시험 제거, 빈 시작하면 블록 복원, 기존 run 이벤트와 원래 두 블록 최종 확인 |
| 실제 명령 실행 | 미검증 | 실제 커맨드는 실행하지 않음 |

당시 PIG를 제외한 위 대표 QA 선택값은 11개 변환표에 없었으므로 UI 연결·값 유지 PASS를 문자열 매핑/게임 실행 PASS로 확대하지 않는다.
