# CBX v0.0.42 — 블록 ID → 아이템 ID 공통 변환 실게임 QA 원장

2026-12-26 사용자 전달 QA 두 건을 시간순으로 보존한다. 중복 사본은 한 번만 반영했다.
초기 관찰과 재시험 판정을 별도로 유지한다. 재시험의 R01·R03·N03·W02는
동일한 CBX 호출을 새 진단 이벤트에서 실행한 기능 PASS이며, 원래 이벤트의
미응답이 해결됐다는 뜻이 아니다. 확장 SHA 및 실제 명령 문자열 독립 확인은
없고, 전수·멀티플레이·모든 실행 경로 성공으로 확대하지 않는다.

후속 v0.0.43 결과는 [통합 UI·ID QA](CBX_V0_0_43_UI_ID_QA_KO.md) 참조.
기존 상수 및 별칭 전체 근거는 [MakeCode 기본 선택기·명령 ID 매핑](MAKECODE_NATIVE_ID_CATALOG_KO.md) 참조.

---

## CBX 블록 ID → 아이템 ID 공통 변환 인게임 QA 결과

### 환경과 판정 범위
- Minecraft Education 26.34, CBX QA 월드(크리에이티브/평화로움), MakeCode UseThis 프로젝트. 사용자가 요청서의 UsedThis와 동일하다고 확인함.
- 사용자가 확장을 업데이트한 뒤 command_block_coding v0.0.42와 신규 두 블록을 확인했다. 게임에서 커밋 SHA는 독립 확인하지 못했다.
- 아래 ‘관찰 일치’는 표시된 지급·상태·로그와 기대가 맞았다는 뜻이다. 생성 명령 문자열은 게임에서 직접 노출되지 않아 별도 확인하지 못했다.
- 각 사례에서 별도 언급이 없는 JS→Blocks 왕복은 확인하지 않았다. 응답 지연·미응답은 제품 실패로 단정하지 않는다.

### UI 확인
- 기존 MakeCode 아이템 ID, 아이템 Registry, 블록 ID 메뉴와 신규 ‘블록 ID → 아이템 ID’, ‘MakeCode 블록 ID (지급용)’이 보였다.
- BED 지급용의 JS→Blocks에서 침대 아이콘과 data 14가 유지되었다. lesson:custom도 JS→Blocks→JS에서 ID가 보존되었다. 숨김 RED_BED는 JS 원문으로 실행했다.


### 대표 사례 결과
| ID | 입력 | 실제 관찰 | 판정 |
|---|---|---|---|
| N01 | 지급용 BED, data 14 | 빨간 침대 1개 지급; 별도 경고 없음. 침대 아이콘·data 14 유지 | 관찰 일치 |
| N02 | 지급용 DIAMOND_BLOCK | 다이아몬드 블록 1개 지급; 별도 경고 없음 | 관찰 일치 |
| N03 | 지급용 BANNER, data 15 | 흰 현수막 1개 지급 및 data 15 필터로 제거. 첫 전송은 미응답 후 재시도하여 어느 전송의 응답인지 불명 | 부분 관찰 |
| N04 | 지급용 OAK_SIGN | 참나무 표지판 1개 지급; 별도 경고 없음 | 관찰 일치 |
| R01 | standingSign Registry → 아이템 | 1회 전송 후 약 60초 동안 지급·경고가 보이지 않음. 처리 여부 불명 | 미검증 |
| R02 | standingBanner Registry → 아이템 | 검은 현수막 1개 지급; 별도 경고 없음 | 관찰 일치 |
| R03 | MakeCode MUSHROOM14 → 블록 → 아이템 | 1회 전송 후 약 31초 동안 지급·경고가 보이지 않음. 처리 여부 불명, 설치·bits 미확인 | 미검증 |
| R04 | 직접 입력 stone → 아이템 | 돌 1개 지급; 별도 경고 없음 | 관찰 일치 |
| R05 | water / air → 아이템 | 각각 BLOCK_ITEM_UNMAPPED 및 ITEM_ID_INVALID; 지급 메시지 없음 | 차단 관찰 |
| R06 | lesson:custom → 아이템 | JS→Blocks→JS에서 문자열 보존. 실제 팩 없어 지급 명령 미실행 | 정적 확인만 |
| W01 | 숨김 RED_BED, count 2, 명시 data 0 | NATIVE_ITEM_DATA_OVERRIDE 경고와 흰 침대 2개 지급 | 관찰 일치 |
| W02 | MUSHROOM14, 명시 data 0 | NATIVE_ITEM_DATA_OVERRIDE 경고, 갈색 버섯 블록 1개 지급 및 data 0 필터로 제거. 설치 후 bits는 미확인 | 부분 관찰 |
| W03 | 기존 SETBLOCK MUSHROOM14, 명시 bits 0, keep | NATIVE_BLOCK_STATE_OVERRIDE 경고; 시험 좌표의 brown_mushroom_block huge_mushroom_bits=0 검색 성공 | 관찰 일치 |
| S01 | 기존 SETBLOCK OAK_SIGN / BANNER, keep | standing_sign과 standing_banner 각각 설치 및 ground_sign_direction=0 검색 성공 | 관찰 일치 |
| E01 GIVE | EXECUTE as @s → RUN, 지급용 BED data 14 | 빨간 침대 1개 지급; 약 39초 지연 | 관찰 일치 |

### 로그와 확인 한계
- water와 air는 각각 `PROJECT ERROR [BLOCK_ITEM_UNMAPPED]`와 `ERROR [ITEM_ID_INVALID]`가 표시되고 지급되지 않았다.
- W01/W02는 `WARNING NATIVE_ITEM_DATA_OVERRIDE`, W03은 `WARNING NATIVE_BLOCK_STATE_OVERRIDE`를 표시했다. 각 경고는 명시 입력을 유지한다고 안내했다.
- 이벤트 응답이 10~40초가량 지연되는 경우가 있었다. R01/R03은 출력이 없어 실행 여부를 확정하지 못했다. N03의 지급 응답은 최초 전송과 재시도 중 어느 쪽인지 구분하지 못했다.
- 생성된 명령 문자열은 게임 화면에 직접 표시되지 않아 확인하지 못했다. R06은 팩 없이 정적 왕복만 확인했고 실제 지급은 실행하지 않았다.
### E01 SETBLOCK
- EXECUTE as @s → RUN, stone, ~2 ~ ~, keep: 약 35초 후 좌표 -3 -60 -3에서 `minecraft:stone` 검색 성공. 설치 관찰은 기대와 일치하나 생성 명령 문자열은 미노출.

### 정리
- 생성한 임시 채팅 이벤트를 모두 제거하고 기존 빈 run 이벤트만 남긴 것을 JS와 Blocks에서 확인했다. 런타임은 정지 상태다.
- 지급된 시험 아이템만 각각의 ID와 data로 제거했다. 최종 본인 인벤토리와 핫바의 표시된 슬롯은 모두 비어 있어 시작 상태와 일치한다.
- 시험 좌표 -3 -60 -3은 시작 시 air였으며, 시험 블록 제거 후 `testforblock`으로 air 복원을 확인했다. 전체 인벤토리 clear는 사용하지 않았다.

---

## CBX 인게임 QA 추가 결과

2026-12-26 · `CBX QA` · `UseThis`

**CBX의 지급·변환 결과는 4건 모두 PASS다.** 기존 `qacbxitem`은 네 입력 모두 게임 채팅에 접수됐지만 관찰 시간 내 지급 응답이 없었다. 같은 CBX 호출을 별도 진단 이벤트에서 실행하자 네 건 모두 지급됐으며, 두 버섯은 손 설치 상태까지 일치했다. 기존 이벤트의 미응답 원인은 미확정이다.

### 환경과 범위

| 항목 | 기록 |
|---|---|
| Minecraft Education | 26.34. 사용자 지정 및 기존 QA 기록 기준. 이번 월드 화면에서 게임 버전 숫자는 별도로 확인하지 못했다. |
| CBX Extension | 0.0.42. 사용자 지정 및 기존 QA의 업데이트 확인 기준. 이번 화면에 ‘블록 ID → 아이템 ID’와 ‘MakeCode 블록 ID (지급용)’이 표시됐다. 확장 버전 숫자와 요청서의 커밋 SHA는 이번에 독립 확인하지 못했다. |
| MakeCode | 버전 정보에서 Minecraft 타깃 `2.2.14`, MakeCode `13.2.21` 확인. |
| 월드와 프로젝트 | 설정에서 `CBX QA`, 크리에이티브, 평화로움을 확인했다. 게임에 이미 열린 `UseThis`를 이어서 사용했다. 프로젝트 이름은 사용자 및 기존 QA 기록 기준이다. |
| 실행 조건 | 본인 1명, 호스팅 시작 전 상태. 시작 시 인벤토리와 핫바 36칸이 비어 있었다. 지급 대상은 실행자 `@s`였다. |
| 대상 | 기존 결과에서 R01·R03은 미검증이었다. N03은 어느 전송의 응답인지 불명확했고 W02는 지급 경고와 data 0까지만 관찰됐다. 이번 시험은 이 네 건에 한정했다. |

### 결과

PASS는 동일 인자로 호출한 CBX `Command.give`에서 기대한 아이템과 요청된 설치 상태를 게임에서 확인했다는 뜻이다. 기존 `qacbxitem`의 종단 실행은 네 건 모두 미응답으로 남았다. ‘예상 GIVE’는 요청서의 기대 문자열이며, 게임에서 CBX가 생성한 명령 문자열은 확인할 수 없었다.

| ID | 기존 / 진단 채팅 입력 | 선택기·Registry 및 JS↔Blocks | 예상 GIVE | 실제 지급·설치·상태 | 경고 | CBX 기능 |
|---|---|---|---|---|---|---|
| R01 | `qacbxitem 4` / `qacbxdiag 4` | ‘블록 ID → 아이템 ID’에 `minecraft:standing_sign` Registry 블록 연결. JS 복귀 후 `fromBlock(standingSign())` 경로 유지. | `give @s minecraft:oak_sign` | 참나무 표지판 1개, 핫바 1번. 진입·지급·반환 순으로 표시. | 관찰 없음 | **PASS** |
| R03 | `qacbxitem 5` / `qacbxdiag 5` | ‘블록 ID → 아이템 ID’에 MakeCode 블록 연결. JS 복귀 후 `fromBlock(fromMakeCodeBlock(MUSHROOM14))` 유지. | `give @s minecraft:brown_mushroom_block 1 14` | 갈색 버섯 블록 1개, 핫바 2번. 지급품을 직접 설치해 `huge_mushroom_bits=14` 확인. | 관찰 없음 | **PASS** |
| N03 | `qacbxitem 3` / `qacbxdiag 3` | 지급용 MakeCode 블록 선택기가 연결됐고, JS 왕복에서 `BANNER`, 수량 1, data 15 유지. | `give @s minecraft:banner 1 15` | 하얀색 현수막 1개, 핫바 3번. 새 진단 입력을 한 번만 보내 진입·지급·반환 순서와 흰 아이콘을 확인했다. | 관찰 없음 | **PASS** |
| W02 | `qacbxitem 9` / `qacbxdiag 9` | 지급용 MakeCode 블록에 수량 1, data 0 연결. JS 왕복에서 `MUSHROOM14`와 명시 data 0 유지. | `give @s minecraft:brown_mushroom_block 1 0` | 갈색 버섯 블록 1개, 핫바 4번. R03과 다른 슬롯에 남았으며, 지급품을 직접 설치해 `huge_mushroom_bits=0` 확인. | `NATIVE_ITEM_DATA_OVERRIDE` | **PASS** |

### 지급·설치 증거

진단 이벤트는 기존 분기와 같은 CBX 호출을 실행한다. `QA-ENTER-<번호>`는 호출 직전에, `QA-RETURN-<번호>`는 호출이 반환된 뒤에 기록된다. 아래 지급 메시지와 반환 로그는 각 번호의 진입 로그 뒤에 표시됐다. 이 시점에 슬롯 1~4에 시험품이 각각 한 개씩 있었다.

| ID | 게임의 지급 응답 | 관찰 |
|---|---|---|
| R01 | `참나무 표지판 * 1이(가) 적용되었습니다` | 첫 약 1초 화면에는 `QA-ENTER-4`까지 표시됐다. 15초 이내 다음 채팅 조회에서 지급과 `QA-RETURN-4`를 함께 확인했다. |
| R03 | `갈색 버섯 블록 * 1이(가) 적용되었습니다` | 첫 약 2.5초 이내 화면에 지급과 반환이 표시됐다. 2번 슬롯 지급품만 우클릭으로 설치했다. 윗면과 옆면이 짙은 갈색 갓 표면이었다. |
| N03 | `하얀색 현수막 * 1이(가) 적용되었습니다` | 첫 약 1.5초 이내 화면에 지급과 반환이 표시됐다. 게임의 하얀색 이름과 흰 아이콘이 일치했다. |
| W02 | `갈색 버섯 블록 * 1이(가) 적용되었습니다` | 첫 약 2초 이내 화면에 경고·지급·반환이 표시됐다. 4번 슬롯 지급품만 우클릭으로 설치했다. 윗면과 옆면이 밝은 반점 무늬였다. |

시간은 입력 호출부터 관찰 화면이 돌아오기까지의 대략적인 상한이다. 게임 내부 실행 시간은 측정하지 않았다. W02의 경고 원문에서 플레이어 접두사를 제외한 내용은 다음과 같다.

~~~text
WARNING NATIVE_ITEM_DATA_OVERRIDE: 명시한 data가 MakeCode 선택의 data 14 값을 변경합니다. 직접 입력한 값을 유지합니다.
~~~

버섯 설치는 잔디 받침 `-4 -61 -5` 위의 빈 칸 `-4 -60 -5`에서 각 지급품을 손으로 놓아 검증했다. R03을 조회하고 제거한 뒤 같은 칸을 W02에 재사용했다. 아래 입력을 각각 실행했고 두 번 모두 `좌표 -4,-60,-5의 블록이 검색되었습니다.`가 표시됐다.

~~~mcfunction
/testforblock -4 -60 -5 minecraft:brown_mushroom_block ["huge_mushroom_bits"=14]
/testforblock -4 -60 -5 minecraft:brown_mushroom_block ["huge_mushroom_bits"=0]
~~~

### 응답 지연과 미응답 진단

| 비교 | 관찰 | 판단 |
|---|---|---|
| 자동화 입력과 게임 채팅 | 전송 전에 게임 입력란에 정확한 문자열을 확인했다. 전송 직후 약 1~2초 이내 화면에 각 `qacbxitem` 입력이 남았다. 해당 전송의 입력 호출 자체는 약 0.09초였다. | 이번 미응답은 게임이 텍스트를 받은 이후에 발생했다. 전송 누락은 관찰되지 않았다. |
| 바닐라 대조 | `/testforblock -3 -60 -3 air`와 잔디 받침 조회가 첫 응답 화면에서 성공했다. | 같은 세션에서 게임 명령이 처리되고 결과 화면도 조회됐다. |
| 기존 이벤트 첫 시도 | `qacbxitem 4 / 3 / 5 / 9`를 각 1회 전송했다. 최소 약 270 / 154 / 98 / 61초까지 네 건 모두 지급·경고가 없었으며, 이후 채팅에도 해당 결과가 나타나지 않았다. | 채팅 접수 확인. 기존 핸들러 안에서 실행이 시작됐는지는 확인할 수 없다. |
| MakeCode 기본 대조 | 시작 로그 `QA-RUNTIME-READY`를 확인했다. `qacbxprobe 42`에 기본 `player.say`가 약 1.3초 이내 화면에서 `QA-PROBE-42`로 응답했다. 같은 실행 중 기존 `qacbxitem 4`와 `3`을 한 번씩 다시 보냈지만 각각 약 90초, 62초 경과 시점에도 응답이 없었다. | MakeCode의 숫자 인자 수신과 채팅 출력은 작동했다. 기존 이벤트의 미응답은 같은 세션에서도 재현됐다. |
| 동일 CBX 호출 재실행 | 새 `qacbxdiag` 이벤트에서 같은 네 호출을 각각 한 번 실행했다. 전부 진입→지급→반환이 관찰됐다. W02는 지급 앞에 덮어쓰기 경고가 나왔다. | 네 변환·지급 기능이 실제 실행됐다. 새 이벤트 이름, 재실행, 진입 로그를 함께 도입했기 때문에 어느 차이가 기존 경로의 미응답에 영향을 줬는지는 구분할 수 없다. |
| 자동화 도구 관찰 | 바닐라 조회 입력 중 자동화 래퍼의 출력 처리 오류가 1회 있었다. 직후 게임 화면을 새로 조회하니 입력란에 명령이 이미 들어 있었다. 중복 입력 없이 제출했고 조회가 성공했다. | 도구 오류는 화면에서 복구·확인했다. 이 오류는 네 CBX 채팅 전송의 미응답과 별개의 관찰이다. |

Skydive의 과거 미응답 원인은 당시 자료만으로 확정할 수 없다. 이번에는 다른 자동화 경로에서도 게임이 기존 채팅 입력을 받은 뒤 미응답이 발생했다. 동시에 동일한 CBX 호출 네 건이 다른 이벤트에서 성공했다. 따라서 **기존 이벤트의 게임 내 미응답은 재현됐고, CBX 변환 자체의 결함이나 Skydive 자체의 장애로 원인을 확정할 수 없다.**

### 원복

- 이번 시작 시점에 열려 있던 프로젝트에는 기존 빈 `run`과 `qacbxitem`이 남아 있었다. 두 이벤트와 기존 분기는 보존했다. 이번에 60행부터 추가한 `qacbxprobe`·`qacbxdiag` 및 시작 로그만 제거했다. JS에서 59행의 기존 이벤트 끝과 빈 60행을 확인한 뒤 복원본을 실행했다. 마지막에 Blocks로 돌아가 기존 두 이벤트가 표시되는 것을 확인했다.
- 시험 지급품 네 개만 크리에이티브 목록에 한 슬롯씩 반환했다. 최종 인벤토리·핫바 36칸이 비어 있었고 기존 첫 슬롯 선택을 복원했다.
- 손 설치한 버섯을 각각 제거했다. W02 제거 후 바로 아래 잔디 블록이 흙으로 바뀌어, 위가 공기이고 아래가 흙일 때만 원래 `grass_block`으로 복원했다. 최종 조회에서 기존 시험 칸 `-3 -60 -3`과 이번 설치 칸 `-4 -60 -5`가 모두 공기였고 받침 `-4 -61 -5`가 잔디 블록이었다.
- 같은 플레이어 좌표 `-4.33, -60.00, -2.41`에서 수직 시선 회전 `+125`를 적용하고 완료 후 `-125`로 되돌렸다.

<details>
<summary>임시 진단 코드와 기존 분기 대조 방법</summary>

아래 코드는 프로젝트 끝에 덧붙여 실행한 뒤 제거했다. 기존 분기의 대상, 아이템 변환 및 수량·data 인자를 그대로 사용했다.

~~~ts
player.onChat("qacbxprobe", function (n) {
    player.say("QA-PROBE-" + n)
})
player.say("QA-RUNTIME-READY")
player.onChat("qacbxdiag", function (n) {
    player.say("QA-ENTER-" + n)
    if (n == 4) {
        Command.give(
            MCFunctionFields.self(MCFunctionFields.noSelectorCondition()),
            MCFunctionItemLibrary.fromBlock(MCFunctionBlockLibrary.standingSign())
        )
    } else if (n == 5) {
        Command.give(
            MCFunctionFields.self(MCFunctionFields.noSelectorCondition()),
            MCFunctionItemLibrary.fromBlock(MCFunctionBlockLibrary.fromMakeCodeBlock(MUSHROOM14))
        )
    } else if (n == 3) {
        Command.give(
            MCFunctionFields.self(MCFunctionFields.noSelectorCondition()),
            MCFunctionItemLibrary.fromMakeCodeBlock(BANNER), Command.giveCount(1), Command.giveData(15)
        )
    } else if (n == 9) {
        Command.give(
            MCFunctionFields.self(MCFunctionFields.noSelectorCondition()),
            MCFunctionItemLibrary.fromMakeCodeBlock(MUSHROOM14), Command.giveCount(1), Command.giveData(0)
        )
    }
    player.say("QA-RETURN-" + n)
})
~~~

</details>
