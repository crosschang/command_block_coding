# MakeCode 한국어 도구 상자 전수 검수

기준 커밋은 bdbbb40이다. 검수 당시 로컬에 있던 EXECUTE 원블록, LANG, 다이얼로그 원블록의 한국어 수정본을 포함해 대조했다. 이 문서의 검수 결과는 소스 기준이며, 실제 편집기 화면은 확인 전이다.

## 적용 기록

아래 표는 수정 전 검수 자료다. 번역 누락 219개를 채우고, 문법 표기 항목 121개와 문구 보완 3개를 검토해 반영했다. 문서 기준에 따라 일반 LOCATE의 biome·structure 선택지, WEATHER의 clear·rain·thunder 선택지 등도 한국어 뜻과 함께 표시했다.

시야각 공용 블록은 설정과 초기화의 실제 문법인 fov_set과 fov_clear를 동작 드롭다운에 표시했다. RESOURCEURI의 대상 링크 비우기는 대상에 따라 default 또는 named를 출력하므로 두 토큰을 대상 입력 블록에 표시했다. clear는 모든 링크를 비우는 동작에 표시했다.

## 수정 기준

- 실제 명령어 이름은 영문으로 표시한다. 수업에서 직접 입력하는 하위 명령어와 EXECUTE 절은 영문 문법과 한국어 뜻을 함께 표시한다. 예를 들어 **STRUCTURE LOAD (불러오기)**, **at 대상의 위치에서 실행**으로 쓴다.
- 입력 칸 이름, 편집 안내, 선택지의 뜻은 한국어로 쓴다. tell / msg / w 같은 명령어 별칭, @s, ~, ^, 비교 기호, minecraft: ID는 원래 표기를 유지한다.
- 다이얼로그 원블록의 **열 때**, **닫을 때**, **버튼**은 파일 편집용 문구다. 게임 명령 /dialogue open과 /dialogue change의 open과 change는 영문으로 표시한다.
- 블록 ID, JavaScript 함수 이름, 입력 자리표시자, 선택 칸 구분자와 명령 실행 결과를 유지한다. 일반 명령과 EXECUTE 원블록에 같은 명령이 있으면 같은 용어를 쓴다.

## 명령 문법 확인 목록

실제 출력은 [명령 생성 코드](../src/compiler/compiler.ts)를 기준으로 삼았다. 통합 블록이 여러 동작을 받으면 해당 하위 문법은 동작 블록이나 드롭다운에서 확인할 수 있게 표시한다.

| 명령 그룹 | 표시할 영문 문법 | 수정 지점 |
| --- | --- | --- |
| EXECUTE | as, at, in, positioned, positioned as, rotated, rotated as, facing, facing entity, align, anchored, if, unless, entity, block, blocks, score, matches, run | C자형의 절, 원블록 연결용 절과 선택지 |
| PLACE · LOCATE · STRUCTURE | feature, featurerule, jigsaw, structure, biome, save, load, delete | 일반 명령과 원블록 RUN에 같은 표기 적용 |
| TAG · TIME | list, add, remove / set, add, query, daytime, gametime, day | 태그 동작과 시간 조회 선택지 |
| DIALOGUE · RIDE | open, change / start_riding, stop_riding, evict_riders, summon_rider, summon_ride | 게임 명령 동작 블록과 선택지 |
| CAMERA | set, clear, fade, play_spline, fov_set, fov_clear, attach_to_entity, detach_from_entity, target_entity, remove_target | 시야각은 FOV라는 이름에 실제 하위 명령을 함께 표시 |
| SCOREBOARD · LOOT | objectives, players, list, add, remove, setdisplay, operation, reset, test, random / give, insert, replace, spawn, kill, loot, mine | 동작 선택 블록 또는 드롭다운에서 확인 |
| GAMETEST · SCRIPT | create, run, runset, runsetuntilfail, runthis, runthese, pos, stopall, clearall / debugger, diagnostics, profiler 및 각 동작 | 통합 블록의 선택값과 독립 블록에서 출력 문법 대조 |
| TICKINGAREA · SCHEDULE · RESOURCEURI | add, remove, remove_all, list, all-dimensions, preload / delay, on_area_loaded, add, clear, replace, append / clear, default, named | 공용 블록에서 선택한 동작과 실제 명령 형식 대조 |
| 그 외 공개 명령 | AGENT, CODEBUILDER, AIMASSIST, INPUTPERMISSION, WEATHER 등 | 명령명 유지. 항목별 목록에서 각 블록의 본문과 선택값 확인 |

## 적용 후 재검증

1. 항목별 목록에서 **명령어 복원**, **문법 표시 보완**, **문구 보완**을 처리한다.
2. **번역 누락**을 채우고 공통 용어를 맞춘다. 명령에 그대로 입력하는 식별자와 기호는 영문 표기를 유지한다.
3. TypeScript를 사용할 수 있는 환경에서 node tests/dev/block_localization_regression.cjs를 실행해 번역 키와 블록 입력 구조를 점검한다.
4. 확장 업데이트 후 기존 UsedThis의 한국어 편집기에서 메뉴, 기본 입력 블록과 드롭다운을 확인한다. JavaScript → 블록 → JavaScript로 왕복해 호출과 인수가 유지되는지 확인한다.

## 범위와 집계

pxt.json에 등록된 TypeScript의 공개 함수 블록, 메뉴 선언, 드롭다운 항목을 [한국어 번역 파일](../_locales/ko/command_block_coding-strings.json)과 대조했다. 도구 상자 위치를 따로 지정한 블록은 실제 표시 대상 메뉴에 넣었다. 숨겨진 호환 블록, 자동 생성된 Minecraft ID, 게임 채팅, 행동팩 메시지, 도움말 문장은 이 집계에서 제외했다.

| 항목 | 검수 수 | 번역 누락 | 명령·문법 보완 | 문구 보완 | 기호·별칭 유지 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 공개 블록 | 524 | 127 | 94 | 3 | — |
| 메뉴 선언 | 34 | 23 | — | — | — |
| 드롭다운 항목 | 327 | 69 | 27 | — | 9 |

같은 이름이 여러 선언에서 쓰일 수 있어 집계는 번역 항목 단위다. 등록 확인은 번역 항목이 존재하고, 앞에서 지정한 점검 규칙에 걸리지 않았다는 뜻이다. 실제 표시 또는 모든 선택값의 실행 통과를 뜻하지 않는다.

## 항목별 검수 기록

<details><summary>블록 · Command (266개)</summary>

| 번역 키 | 영어 원문 | 현재 한국어 | 검수 결과 | 수정 참고 |
| --- | --- | --- | --- | --- |
| `Command.aimAssistActionClear\|block` | clear | 해제 | 등록 확인 | — |
| `Command.aimAssistActionPreset\|block` | preset ID $presetId | 프리셋 ID $presetId | 등록 확인 | — |
| `Command.aimAssistActionSet\|block` | set &#124;&#124; $options | 설정 &#124;&#124; $options | 등록 확인 | — |
| `Command.aimAssistOptions\|block` | aim options X $xAngle Y $yAngle distance $distance mode $mode &#124;&#124; preset $presetId | 조준 옵션 X $xAngle Y $yAngle 거리 $distance 모드 $mode &#124;&#124; 프리셋 $presetId | 등록 확인 | — |
| `Command.aimAssist\|block` | AIMASSIST player $target action $action | AIMASSIST 플레이어 $target 동작 $action | 등록 확인 | — |
| `Command.cameraActionClear\|block` | clear camera | 카메라 초기화 | 문법 표시 보완 | clear |
| `Command.cameraActionEntityCompact\|block` | entity control $operation | 엔티티 조작 $operation | 등록 확인 | — |
| `Command.cameraActionFadeCompact\|block` | fade &#124;&#124; settings $settings | 페이드 &#124;&#124; 설정 $settings | 문법 표시 보완 | fade |
| `Command.cameraActionFovCompact\|block` | FOV $operation | 시야각 $operation | 문법 표시 보완 | fov_set / fov_clear |
| `Command.cameraActionSetChain\|block` | set $preset&#124;options $options | 프리셋 $preset 설정&#124;옵션 $options | 문법 표시 보완 | set |
| `Command.cameraActionSpline\|block` | play spline $splineName | 스플라인 $splineName 재생 | 문법 표시 보완 | play_spline |
| `Command.cameraCommand\|block` | CAMERA target $target command $action | CAMERA 대상 $target 동작 $action | 등록 확인 | — |
| `Command.cameraEase\|block` | camera ease seconds $seconds type $type | 카메라 전환 시간 $seconds 초 유형 $type | 등록 확인 | — |
| `Command.cameraEntityAttachOption\|block` | attach to entity $entity | 엔티티 $entity 에 부착 | 문법 표시 보완 | attach_to_entity |
| `Command.cameraEntityDetachOption\|block` | detach from entity | 엔티티에서 분리 | 문법 표시 보완 | detach_from_entity |
| `Command.cameraEntityOffset\|block` | camera entity offset x $x y $y z $z | 엔티티 기준 오프셋 X $x Y $y Z $z | 등록 확인 | — |
| `Command.cameraEntityRemoveOption\|block` | remove tracking target | 추적 대상 해제 | 문법 표시 보완 | remove_target |
| `Command.cameraEntityTrackDirect\|block` | track entity $entity | 엔티티 $entity 추적 | 문법 표시 보완 | target_entity |
| `Command.cameraEntityTrackOffset\|block` | track entity $entity target center offset $offset | 엔티티 $entity 추적 중심 오프셋 $offset | 문법 표시 보완 | target_entity |
| `Command.cameraFacingEntity\|block` | camera facing entity $target | 카메라가 엔티티 $target 바라보기 | 등록 확인 | — |
| `Command.cameraFacingPosition\|block` | camera facing position $position | 카메라가 좌표 $position 바라보기 | 등록 확인 | — |
| `Command.cameraFadeColorOnly\|block` | fade color $color | 페이드 색상 $color | 등록 확인 | — |
| `Command.cameraFadeColor\|block` | camera fade RGB red $red green $green blue $blue | 페이드 색상 RGB 빨강 $red 초록 $green 파랑 $blue | 등록 확인 | — |
| `Command.cameraFadeTimeColor\|block` | fade time $time color $color | 페이드 시간 $time 색상 $color | 등록 확인 | — |
| `Command.cameraFadeTimeOnly\|block` | fade time $time | 페이드 시간 $time | 등록 확인 | — |
| `Command.cameraFadeTime\|block` | camera fade time in $fadeIn hold $hold out $fadeOut | 페이드 인 $fadeIn 유지 $hold 페이드 아웃 $fadeOut | 등록 확인 | — |
| `Command.cameraFovClearDirect\|block` | FOV clear | 시야각 초기화 | 문법 표시 보완 | fov_clear |
| `Command.cameraFovClearEased\|block` | FOV clear transition $ease | 시야각 초기화 전환 $ease | 문법 표시 보완 | fov_clear |
| `Command.cameraFovSetDirect\|block` | FOV set value $value | 시야각을 $value 로 설정 | 문법 표시 보완 | fov_set |
| `Command.cameraFovSetEased\|block` | FOV set value $value transition $ease | 시야각을 $value 로 설정 전환 $ease | 문법 표시 보완 | fov_set |
| `Command.cameraOrientationFacing\|block` | camera orientation $facing | 카메라 방향 $facing | 등록 확인 | — |
| `Command.cameraOrientationRotation\|block` | camera orientation rotation $rotation | 카메라 방향 회전 $rotation | 등록 확인 | — |
| `Command.cameraPresetCustom\|block` | custom camera preset ID $presetId | 사용자 지정 카메라 프리셋 ID $presetId | 등록 확인 | — |
| `Command.cameraSetChainDefault\|block` | default | 기본값 | 등록 확인 | — |
| `Command.cameraSetChainEase\|block` | ease $ease&#124;next $next | 전환 $ease&#124;다음 설정 $next | 등록 확인 | — |
| `Command.cameraSetChainEnd\|block` | end SET options | SET 옵션 끝 | 등록 확인 | — |
| `Command.cameraSetChainEntity\|block` | entity offset $offset | 엔티티 기준 오프셋 $offset | 등록 확인 | — |
| `Command.cameraSetChainFacingEntity\|block` | facing entity $facing | 엔티티 $facing 바라보기 | 등록 확인 | — |
| `Command.cameraSetChainFacingPosition\|block` | facing position $facing | 좌표 $facing 바라보기 | 등록 확인 | — |
| `Command.cameraSetChainPos\|block` | pos $position&#124;next $next | 좌표 $position&#124;다음 설정 $next | 등록 확인 | — |
| `Command.cameraSetChainRot\|block` | rot $rotation&#124;next $next | 회전 $rotation&#124;다음 설정 $next | 등록 확인 | — |
| `Command.cameraSetChainView\|block` | view offset $offset&#124;next $next | 시점 오프셋 $offset&#124;다음 설정 $next | 등록 확인 | — |
| `Command.cameraTargetCenterOffset\|block` | target center offset x $x y $y z $z | 대상 중심 오프셋 X $x Y $y Z $z | 등록 확인 | — |
| `Command.cameraViewOffset\|block` | camera view offset x $x y $y | 카메라 시점 오프셋 X $x Y $y | 등록 확인 | — |
| `Command.cameraShakeAdd\|block` | CAMERASHAKE add target $target &#124;&#124; $intensity $seconds $shakeType | — | 번역 누락 | CAMERASHAKE |
| `Command.cameraShakeIntensity\|block` | shake intensity $value | 흔들기 강도 $value | 등록 확인 | — |
| `Command.cameraShakeSeconds\|block` | shake seconds $value | 흔들기 시간 $value 초 | 등록 확인 | — |
| `Command.cameraShakeStop\|block` | CAMERASHAKE stop &#124;&#124; target $target | — | 번역 누락 | CAMERASHAKE |
| `Command.cameraShakeType\|block` | shake type $type | 흔들기 유형 $type | 등록 확인 | — |
| `Command.clearData\|block` | data $data | 데이터 값 $data | 등록 확인 | — |
| `Command.clearItem\|block` | item $item | 아이템 $item | 등록 확인 | — |
| `Command.clearMaxCount\|block` | max count $maxCount | 최대 개수 $maxCount | 등록 확인 | — |
| `Command.clear\|block` | CLEAR &#124;&#124; target $target $item $data $maxCount | — | 번역 누락 | CLEAR |
| `Command.cloneFiltered\|block` | filtered block $block &#124;&#124; states $states | — | 번역 누락 | 문구를 한국어로 |
| `Command.cloneMasked\|block` | masked | — | 번역 누락 | 문구를 한국어로 |
| `Command.cloneMode\|block` | mode $mode | 복사 방식 $mode | 등록 확인 | — |
| `Command.cloneReplaceMask\|block` | replace mask | 모든 블록 복사 | 등록 확인 | — |
| `Command.clone\|block` | CLONE begin $begin end $end destination $destination &#124;&#124; $mask $mode | — | 번역 누락 | CLONE |
| `Command.comment\|block` | # comment %text | # 주석 %text | 등록 확인 | — |
| `Command.controlScheme\|block` | CONTROLSCHEME player $target control scheme $setting | CONTROLSCHEME 플레이어 $target 조작 방식 $setting | 등록 확인 | — |
| `Command.damageCauseChoice\|block` | damage cause $choice | 피해 원인 $choice | 등록 확인 | — |
| `Command.damageCauseCustom\|block` | damage cause ID $id | — | 번역 누락 | 문구를 한국어로 |
| `Command.damage\|block` | DAMAGE target $target amount $amount &#124;&#124; cause $cause &#124; attacker $damager | DAMAGE 대상 $target 피해량 $amount &#124;&#124; 원인 $cause &#124; 공격자 $damager | 등록 확인 | — |
| `Command.dialogueActionChange\|block` | change scene $sceneName &#124;&#124; player $player | 장면 $sceneName 으로 변경 &#124;&#124; 플레이어 $player | 문법 표시 보완 | change |
| `Command.dialogueActionOpen\|block` | open to player $player &#124;&#124; scene $sceneName | 플레이어 $player 에게 열기 &#124;&#124; 장면 $sceneName | 문법 표시 보완 | open |
| `Command.dialogue\|block` | DIALOGUE NPC $npc action $action | DIALOGUE NPC $npc 동작 $action | 등록 확인 | — |
| `Command.difficultySet\|block` | DIFFICULTY $difficulty | — | 번역 누락 | DIFFICULTY |
| `Command.effectAmplifier\|block` | amplifier $amplifier | 효과 강도 $amplifier | 등록 확인 | — |
| `Command.effectApply\|block` | apply effect $effect | 효과 $effect 적용 | 등록 확인 | — |
| `Command.effectClear\|block` | clear &#124;&#124; effect $effect | — | 번역 누락 | 문구를 한국어로 |
| `Command.effectInfinite\|block` | duration infinite | — | 번역 누락 | 문구를 한국어로 |
| `Command.effectParticles\|block` | hide particles $hideParticles | 파티클 숨기기 $hideParticles | 등록 확인 | — |
| `Command.effectSeconds\|block` | duration $seconds seconds | 지속 시간 $seconds 초 | 등록 확인 | — |
| `Command.effect\|block` | EFFECT target $target action $action &#124;&#124; $duration $amplifier $particles | — | 번역 누락 | EFFECT |
| `Command.enchantLevel\|block` | enchant level $value | 마법 부여 레벨 $value | 등록 확인 | — |
| `Command.enchant\|block` | ENCHANT target $target enchantment $enchantment &#124;&#124; $level | — | 번역 누락 | ENCHANT |
| `Command.eventEntity\|block` | EVENT entity $target trigger $eventId &#124;&#124; owner type hint $ownerEntityId | — | 번역 누락 | EVENT |
| `Command.fillDestroy\|block` | destroy | — | 번역 누락 | 문구를 한국어로 |
| `Command.fillHollow\|block` | hollow | — | 번역 누락 | 문구를 한국어로 |
| `Command.fillKeep\|block` | keep | — | 번역 누락 | 문구를 한국어로 |
| `Command.fillOutline\|block` | outline | — | 번역 누락 | 문구를 한국어로 |
| `Command.fillReplaceOnly\|block` | replace only block $block &#124;&#124; states $states | — | 번역 누락 | 문구를 한국어로 |
| `Command.fillReplace\|block` | replace all | 모두 교체 | 등록 확인 | — |
| `Command.fill\|block` | FILL from $from to $to block $block &#124;&#124; $states $handling | — | 번역 누락 | FILL |
| `Command.fogPop\|block` | pop fog ID $userId | — | 번역 누락 | 문구를 한국어로 |
| `Command.fogPush\|block` | push fog $fogId as $userId | 안개 $fogId 를 이름 $userId 로 추가 | 등록 확인 | — |
| `Command.fogRemove\|block` | remove all fog with ID $userId | — | 번역 누락 | 문구를 한국어로 |
| `Command.fog\|block` | FOG player $target action $action | — | 번역 누락 | FOG |
| `Command.mcFunction\|block` | MCFUNCTION %functionId | — | 번역 누락 | MCFUNCTION |
| `Command.gamemode\|block` | GAMEMODE $gameMode &#124;&#124; target $target | — | 번역 누락 | GAMEMODE |
| `Command.gameruleBooleanAction\|block` | set boolean game rule $rule to $value | 참·거짓 게임 규칙 $rule 을 $value 로 설정 | 등록 확인 | — |
| `Command.gameruleEnumAction\|block` | set game rule $rule to option $value | 게임 규칙 $rule 을 선택값 $value 로 설정 | 등록 확인 | — |
| `Command.gameruleIntegerAction\|block` | set integer game rule $rule to $value | 정수 게임 규칙 $rule 을 $value 로 설정 | 등록 확인 | — |
| `Command.gameruleListAction\|block` | list game rules | 게임 규칙 목록 | 등록 확인 | — |
| `Command.gameruleQueryAction\|block` | query game rule $rule | 게임 규칙 $rule 조회 | 등록 확인 | — |
| `Command.gamerule\|block` | GAMERULE $operation | GAMERULE $operation | 문구 보완 | 게임 규칙 동작 설명 추가 |
| `Command.gameTestCreate\|block` | GAMETEST create $name &#124;&#124; width $width &#124; height $height &#124; depth $depth | GAMETEST 테스트 생성 $name &#124;&#124; 너비 $width &#124; 높이 $height &#124; 깊이 $depth | 문법 표시 보완 | create |
| `Command.gameTestManage\|block` | GAMETEST manage tests $action | GAMETEST 테스트 관리 $action | 등록 확인 | — |
| `Command.gameTestPosition\|block` | GAMETEST show position relative to test origin | GAMETEST 테스트 기준점 위치 표시 | 문법 표시 보완 | pos |
| `Command.gameTestRunOnceMode\|block` | run once | 한 번 실행 | 등록 확인 | — |
| `Command.gameTestRunPlaced\|block` | GAMETEST run placed tests $target | GAMETEST 배치된 테스트 실행 $target | 등록 확인 | — |
| `Command.gameTestRunRepeatMode\|block` | repeat $repeatCount times stop on failure $stopOnFailure | 반복 횟수 $repeatCount 실패 시 중단 $stopOnFailure | 등록 확인 | — |
| `Command.gameTestRunSet\|block` | GAMETEST run test set $mode &#124;&#124; tag $tag &#124; rotation steps $rotationSteps | GAMETEST 묶음 실행 $mode &#124;&#124; 태그 $tag &#124; 회전 단계 $rotationSteps | 등록 확인 | — |
| `Command.runGameTest\|block` | GAMETEST run $name mode $mode &#124;&#124; rotation steps $rotationSteps | GAMETEST 실행 $name 방식 $mode &#124;&#124; 회전 단계 $rotationSteps | 문법 표시 보완 | run |
| `Command.giveCount\|block` | count $count | 개수 $count | 등록 확인 | — |
| `Command.giveData\|block` | data $data | 데이터 값 $data | 등록 확인 | — |
| `Command.give\|block` | GIVE target $target item $item &#124;&#124; $count $data $components | — | 번역 누락 | GIVE |
| `Command.hudElement\|block` | HUD element $element | HUD 요소 $element | 등록 확인 | — |
| `Command.hudSet\|block` | HUD target $target $visibility &#124;&#124; $element | — | 번역 누락 | HUD |
| `Command.inputPermissionQuery\|block` | INPUTPERMISSION query target $target permission $permission &#124;&#124; state filter $state | INPUTPERMISSION 조회 대상 $target 권한 $permission &#124;&#124; 상태 필터 $state | 등록 확인 | — |
| `Command.inputPermissionSet\|block` | INPUTPERMISSION target $target permission $permission state $state | — | 번역 누락 | INPUTPERMISSION |
| `Command.kick\|block` | KICK player $target reason $reason (export only) | KICK player $target reason $reason (내보내기 전용) | 등록 확인 | — |
| `Command.kill\|block` | KILL &#124;&#124; target $target | — | 번역 누락 | KILL |
| `Command.listPlayers\|block` | LIST connected players | LIST 접속자 목록 | 등록 확인 | — |
| `Command.locateNewChunks\|block` | new chunks only $enabled | 새 청크만 검색 $enabled | 등록 확인 | — |
| `Command.locate\|block` | LOCATE $kind ID $id &#124;&#124; $options | LOCATE $kind ID $id 찾기 &#124;&#124; $options | 등록 확인 | — |
| `Command.lootCount\|block` | fill $count loot slots | 전리품으로 슬롯 $count 개 채우기 | 등록 확인 | — |
| `Command.lootGive\|block` | give loot to $target | 전리품을 $target 에게 지급 | 문법 표시 보완 | give |
| `Command.lootHeldTool\|block` | loot tool in $hand | $hand 에 든 도구 사용 | 등록 확인 | — |
| `Command.lootInsert\|block` | insert loot into container at $position | 좌표 $position 의 보관함에 전리품 넣기 | 문법 표시 보완 | insert |
| `Command.lootItemTool\|block` | loot tool item $item | 아이템 $item 을 도구로 사용 | 등록 확인 | — |
| `Command.lootKill\|block` | loot from killing $entity &#124;&#124; tool $tool | 엔티티 $entity 처치 전리품 &#124;&#124; 도구 $tool | 문법 표시 보완 | kill |
| `Command.lootMine\|block` | loot from mining at $position &#124;&#124; tool $tool | 좌표 $position 채굴 전리품 &#124;&#124; 도구 $tool | 문법 표시 보완 | mine |
| `Command.lootReplaceBlock\|block` | replace container at $position slot $slotId &#124;&#124; slot count $count | 좌표 $position 의 보관함 슬롯 $slotId 교체 &#124;&#124; 슬롯 수 $count | 문법 표시 보완 | replace block |
| `Command.lootReplaceEntity\|block` | replace entity $target equipment $slot slot $slotId &#124;&#124; slot count $count | 엔티티 $target 의 장비 $slot 슬롯 $slotId 교체 &#124;&#124; 슬롯 수 $count | 문법 표시 보완 | replace entity |
| `Command.lootSpawn\|block` | drop loot at $position | 좌표 $position 에 전리품 떨어뜨리기 | 문법 표시 보완 | spawn |
| `Command.lootTable\|block` | loot from table $table &#124;&#124; tool $tool | 전리품 테이블 $table &#124;&#124; 도구 $tool | 문법 표시 보완 | loot |
| `Command.loot\|block` | LOOT destination $destination source $source | LOOT 목적지 $destination 출처 $source | 등록 확인 | — |
| `Command.me\|block` | ME $message | — | 번역 누락 | ME |
| `Command.mobEvent\|block` | MOBEVENT $event &#124;&#124; value $value | — | 번역 누락 | MOBEVENT |
| `Command.musicFadeOption\|block` | fade seconds $value | 전환 시간 $value 초 | 등록 확인 | — |
| `Command.musicPlayback\|block` | action $mode track $track &#124;&#124; $volume $fade $repeat | 동작 $mode 음악 $track &#124;&#124; $volume $fade $repeat | 등록 확인 | — |
| `Command.musicRepeatOption\|block` | repeat $repeatMode | 반복 방식 $repeatMode | 등록 확인 | — |
| `Command.musicSetVolumeAction\|block` | set music volume $value | — | 번역 누락 | 문구를 한국어로 |
| `Command.musicStopAction\|block` | stop music &#124;&#124; $fade | — | 번역 누락 | 문구를 한국어로 |
| `Command.musicVolumeOption\|block` | music volume $value | 음악 음량 $value | 등록 확인 | — |
| `Command.music\|block` | MUSIC $operation | — | 번역 누락 | MUSIC |
| `Command.setOperator\|block` | OP / DEOP player $target operator permission $action (export only) | OP / DEOP 플레이어 $target 운영자 권한 $action (내보내기 전용) | 등록 확인 | — |
| `Command.packStack\|block` | PACKSTACK list $stackType packs &#124;&#124; $details | PACKSTACK $stackType 팩 목록 &#124;&#124; $details | 등록 확인 | — |
| `Command.particle\|block` | PARTICLE $particle &#124;&#124; position $position | — | 번역 누락 | PARTICLE |
| `Command.permissionSet\|block` | PERMISSION SET player $target (export only) &#124;&#124; permission $permission | PERMISSION SET 플레이어 $target (내보내기 전용) &#124;&#124; 권한 $permission | 등록 확인 | — |
| `Command.placeFeatureByKind\|block` | PLACE $kind ID $id &#124;&#124; position $position | PLACE $kind ID $id &#124;&#124; 위치 $position | 등록 확인 | — |
| `Command.placeFlag\|block` | PLACE option $value | PLACE 옵션 $value | 등록 확인 | — |
| `Command.placeJigsawOptions\|block` | PLACE JIGSAW options position $position &#124;&#124; keep jigsaws $keepJigsaws include entities $includeEntities liquid $liquid | PLACE JIGSAW 옵션 좌표 $position &#124;&#124; 지그소 유지 $keepJigsaws 엔티티 포함 $includeEntities 액체 $liquid | 등록 확인 | — |
| `Command.placeJigsaw\|block` | PLACE JIGSAW pool $pool target $jigsawTarget max depth $maxDepth &#124;&#124; options $options | PLACE JIGSAW 풀 $pool 대상 $jigsawTarget 최대 깊이 $maxDepth &#124;&#124; 옵션 $options | 등록 확인 | — |
| `Command.placeLiquid\|block` | PLACE liquid $value | PLACE 액체 $value | 등록 확인 | — |
| `Command.placeStructureOptions\|block` | PLACE STRUCTURE options position $position &#124;&#124; ignore start height $ignoreStartHeight keep jigsaws $keepJigsaws include entities $includeEntities liquid $liquid | PLACE 구조물 옵션 좌표 $position &#124;&#124; 시작 높이 무시 $ignoreStartHeight 지그소 유지 $keepJigsaws 엔티티 포함 $includeEntities 액체 $liquid | 등록 확인 | — |
| `Command.placeStructure\|block` | PLACE STRUCTURE $structure &#124;&#124; options $options | PLACE 구조물 $structure &#124;&#124; 옵션 $options | 문법 표시 보완 | STRUCTURE |
| `Command.animationBlend\|block` | blend out $seconds seconds | 애니메이션 전환 시간 $seconds 초 | 등록 확인 | — |
| `Command.animationOptions\|block` | animation next state $nextState &#124;&#124; blend $blend stop $stop controller $controller | 애니메이션 다음 상태 $nextState &#124;&#124; 전환 $blend 종료 $stop 컨트롤러 $controller | 등록 확인 | — |
| `Command.animationStop\|block` | stop when $expression | 종료 조건 $expression | 등록 확인 | — |
| `Command.playAnimation\|block` | PLAYANIMATION entity $target animation $animation &#124;&#124; options $options | — | 번역 누락 | PLAYANIMATION |
| `Command.raw\|block` | RAW COMMAND %command | — | 번역 누락 | 문구를 한국어로 |
| `Command.recipeAll\|block` | all recipes | — | 번역 누락 | 문구를 한국어로 |
| `Command.recipe\|block` | RECIPE $action player $target recipe $recipe | — | 번역 누락 | RECIPE |
| `Command.reload\|block` | RELOAD $scope (execution disabled) | RELOAD $scope (실행 비활성) | 등록 확인 | — |
| `Command.replaceItemDestinationBlock\|block` | block position $position slot $slotId | 블록 좌표 $position 슬롯 $slotId | 등록 확인 | — |
| `Command.replaceItemDestinationEntity\|block` | entity $target equipment $slot slot $slotId | 엔티티 $target 장비 $slot 슬롯 $slotId | 등록 확인 | — |
| `Command.replaceItemDestroy\|block` | destroy old item | — | 번역 누락 | 문구를 한국어로 |
| `Command.replaceItemKeep\|block` | keep old item | — | 번역 누락 | 문구를 한국어로 |
| `Command.replaceItem\|block` | REPLACEITEM destination $destination item $item &#124;&#124; existing item $handling &#124; count $count &#124; data $data &#124; components $components | REPLACEITEM 위치 $destination 아이템 $item &#124;&#124; 기존 아이템 $handling &#124; 개수 $count &#124; 데이터 $data &#124; 구성 요소 $components | 등록 확인 | — |
| `Command.rideActionEvict\|block` | evict riders | 탑승자 내리게 하기 | 문법 표시 보완 | evict_riders |
| `Command.rideActionStart\|block` | start riding mount $mount &#124;&#124; options $options | 탈것 $mount 에 탑승 &#124;&#124; 옵션 $options | 문법 표시 보완 | start_riding |
| `Command.rideActionStop\|block` | stop riding | 내리기 | 문법 표시 보완 | stop_riding |
| `Command.rideActionSummonRider\|block` | summon rider entity $entity &#124;&#124; options $options | 탑승자 엔티티 $entity 소환 &#124;&#124; 옵션 $options | 문법 표시 보완 | summon_rider |
| `Command.rideActionSummonRide\|block` | summon mount entity $entity &#124;&#124; options $options | 탈것 엔티티 $entity 소환 &#124;&#124; 옵션 $options | 문법 표시 보완 | summon_ride |
| `Command.rideStartOptions\|block` | ride teleport $teleport &#124;&#124; fill $fill | 탑승 시 순간이동 $teleport &#124;&#124; 탑승 조건 $fill | 등록 확인 | — |
| `Command.rideSummonRideOptions\|block` | summon ride rule $rule &#124;&#124; spawn event $eventId name $nameTag | 탈것 소환 규칙 $rule &#124;&#124; 생성 이벤트 $eventId 이름표 $nameTag | 등록 확인 | — |
| `Command.rideSummonRiderOptions\|block` | summon rider spawn event $eventId &#124;&#124; name $nameTag | 탑승자 생성 이벤트 $eventId &#124;&#124; 이름표 $nameTag | 등록 확인 | — |
| `Command.ride\|block` | RIDE target $target action $action | RIDE 대상 $target 동작 $action | 등록 확인 | — |
| `Command.say\|block` | SAY %message | — | 번역 누락 | SAY |
| `Command.scheduleAreaAdd\|block` | SCHEDULE run $functionId when area $area loads | SCHEDULE 영역 $area 로드 시 함수 $functionId 실행 | 문법 표시 보완 | on_area_loaded add |
| `Command.scheduleAreaClearNamed\|block` | SCHEDULE cancel runs for ticking area $name &#124;&#124; function $functionId | SCHEDULE 틱 영역 $name 의 실행 예약 취소 &#124;&#124; 함수 $functionId | 문법 표시 보완 | on_area_loaded clear tickingarea |
| `Command.scheduleBox\|block` | area from $from to $to | $from 부터 $to 까지의 영역 | 등록 확인 | — |
| `Command.scheduleCancel\|block` | SCHEDULE cancel $scope for function $functionId | SCHEDULE 함수 $functionId 의 $scope 취소 | 등록 확인 | — |
| `Command.scheduleCircle\|block` | circular area at $center with radius $radius chunks | 중심 $center 반경 $radius 청크의 원형 영역 | 등록 확인 | — |
| `Command.scheduleDelayAdd\|block` | SCHEDULE run $functionId after $time $unit &#124;&#124; $mode | SCHEDULE $time $unit 후 함수 $functionId 실행 &#124;&#124; $mode | 문법 표시 보완 | delay add |
| `Command.scheduleDelayMode\|block` | delay mode $mode | 지연 실행 방식 $mode | 등록 확인 | — |
| `Command.scheduleNamedArea\|block` | ticking area named $name | 틱 영역 이름 $name | 등록 확인 | — |
| `Command.scoreboardFakePlayer\|block` | fake player $name | 가상 플레이어 $name | 등록 확인 | — |
| `Command.scoreboardObjectiveDisplayCompact\|block` | display $slot objective $objective sort $sort | 표시 위치 $slot 목표 $objective 정렬 $sort | 문법 표시 보완 | setdisplay |
| `Command.scoreboardObjectiveList\|block` | list objectives | 목표 목록 보기 | 문법 표시 보완 | objectives list |
| `Command.scoreboardObjectiveManage\|block` | objective $mode name $objective &#124;&#124; display name $displayName | 목표 $mode 이름 $objective &#124;&#124; 표시 이름 $displayName | 문법 표시 보완 | objectives |
| `Command.scoreboardPlayersList\|block` | list players &#124;&#124; target $target | 플레이어 목록 보기 &#124;&#124; 대상 $target | 문법 표시 보완 | players list |
| `Command.scoreboardPlayersOperation\|block` | score $target objective $objective $operator source $source source objective $sourceObjective | 대상 $target 의 목표 $objective 점수 $operator 원본 $source 의 목표 $sourceObjective | 문법 표시 보완 | players operation |
| `Command.scoreboardPlayersRandom\|block` | random score target $target objective $objective min $minimum max $maximum | 대상 $target 의 목표 $objective 에 무작위 점수 설정 최솟값 $minimum 최댓값 $maximum | 문법 표시 보완 | players random |
| `Command.scoreboardPlayersReset\|block` | reset score target $target &#124;&#124; objective $objective | 대상 $target 점수 초기화 &#124;&#124; 목표 $objective | 문법 표시 보완 | players reset |
| `Command.scoreboardPlayersScore\|block` | players $mode target $target objective $objective amount $count | 플레이어 점수 $mode 대상 $target 목표 $objective 값 $count | 등록 확인 | — |
| `Command.scoreboardPlayersTest\|block` | test score target $target objective $objective min $minimum &#124;&#124; max $maximum | 대상 $target 의 목표 $objective 점수 검사 최솟값 $minimum &#124;&#124; 최댓값 $maximum | 문법 표시 보완 | players test |
| `Command.scoreboard\|block` | SCOREBOARD action $action | SCOREBOARD 동작 $action | 등록 확인 | — |
| `Command.scriptCapture\|block` | SCRIPT $kind $action | — | 번역 누락 | SCRIPT |
| `Command.scriptDebuggerClose\|block` | SCRIPT debugger close | SCRIPT 디버거 닫기 | 문법 표시 보완 | debugger close |
| `Command.scriptDebuggerConnect\|block` | SCRIPT debugger connect &#124;&#124; host $host &#124; port $port | SCRIPT 디버거 연결 &#124;&#124; 호스트 $host &#124; 포트 $port | 문법 표시 보완 | debugger connect |
| `Command.scriptDebuggerListen\|block` | SCRIPT debugger listen on port $port | SCRIPT 디버거 연결 대기 포트 $port | 문법 표시 보완 | debugger listen |
| `Command.scriptEvent\|block` | SCRIPTEVENT ID $messageId message $message | — | 번역 누락 | SCRIPTEVENT |
| `Command.setBlockMode\|block` | mode $mode | 배치 방식 $mode | 등록 확인 | — |
| `Command.setblock\|block` | SETBLOCK position $position block $block &#124;&#124; $states $mode | — | 번역 누락 | SETBLOCK |
| `Command.setMaxPlayers\|block` | SETMAXPLAYERS maximum players $maxPlayers | SETMAXPLAYERS 최대 인원 $maxPlayers | 등록 확인 | — |
| `Command.setWorldSpawnCompact\|block` | SETWORLDSPAWN &#124;&#124; position $position | — | 번역 누락 | SETWORLDSPAWN |
| `Command.playSound\|block` | PLAYSOUND $sound &#124;&#124; target $target position $position $volume $pitch $minimumVolume | — | 번역 누락 | PLAYSOUND |
| `Command.soundMinimumVolume\|block` | minimum volume $value | 최소 음량 $value | 등록 확인 | — |
| `Command.soundPitch\|block` | pitch $value | 음높이 $value | 등록 확인 | — |
| `Command.soundVolume\|block` | volume $value | 음량 $value | 등록 확인 | — |
| `Command.stopSound\|block` | STOPSOUND target $target &#124;&#124; sound $sound | — | 번역 누락 | STOPSOUND |
| `Command.playerSpawnPoint\|block` | SPAWNPOINT $action &#124;&#124; target $target | SPAWNPOINT $action &#124;&#124; 대상 $target | 등록 확인 | — |
| `Command.spawnPointActionClear\|block` | reset | 초기화 | 등록 확인 | — |
| `Command.spawnPointActionSet\|block` | set &#124;&#124; position $position | 설정 &#124;&#124; 위치 $position | 등록 확인 | — |
| `Command.spreadCoordinateAbsolute\|block` | spread coordinate $value | 분산 기준 좌표 $value | 등록 확인 | — |
| `Command.spreadCoordinateRelative\|block` | spread coordinate ~$value | — | 번역 누락 | 문구를 한국어로 |
| `Command.spreadPlayers\|block` | SPREADPLAYERS center x $x z $z minimum distance $minimumDistance max range $maxRange target $target &#124;&#124; max height $maxHeight | — | 번역 누락 | SPREADPLAYERS |
| `Command.structureDelete\|block` | STRUCTURE DELETE $name | STRUCTURE 삭제 $name | 문법 표시 보완 | DELETE |
| `Command.structureLoadAnimatedOptions\|block` | animated load rotation $rotation &#124; mirror $mirror &#124; animation $animation &#124;&#124; seconds $seconds &#124; include entities $entities &#124; include blocks $blocks &#124; waterlogged $waterlogged &#124; integrity $integrity &#124; seed $seed | 애니메이션으로 불러오기 회전 $rotation &#124; 반전 $mirror &#124; 애니메이션 $animation &#124;&#124; 초 $seconds &#124; 엔티티 포함 $entities &#124; 블록 포함 $blocks &#124; 물 채움 $waterlogged &#124; 완전성 $integrity &#124; 시드 $seed | 등록 확인 | — |
| `Command.structureLoadOptions\|block` | load rotation $rotation &#124;&#124; mirror $mirror &#124; include entities $entities &#124; include blocks $blocks &#124; waterlogged $waterlogged &#124; integrity $integrity &#124; seed $seed | 불러오기 회전 $rotation &#124;&#124; 반전 $mirror &#124; 엔티티 포함 $entities &#124; 블록 포함 $blocks &#124; 물 채움 $waterlogged &#124; 완전성 $integrity &#124; 시드 $seed | 등록 확인 | — |
| `Command.structureLoad\|block` | STRUCTURE LOAD $name at $to &#124;&#124; options $options | STRUCTURE 불러오기 $name 좌표 $to &#124;&#124; 옵션 $options | 문법 표시 보완 | LOAD |
| `Command.structureSaveMode\|block` | save mode $mode | 저장 방식 $mode | 등록 확인 | — |
| `Command.structureSaveOptions\|block` | save include entities $entities &#124;&#124; mode $mode &#124; include blocks $blocks | 저장 시 엔티티 포함 $entities &#124;&#124; 방식 $mode &#124; 블록 포함 $blocks | 등록 확인 | — |
| `Command.structureSave\|block` | STRUCTURE SAVE $name from $from to $to &#124;&#124; options $options | STRUCTURE 저장 $name 범위 $from 부터 $to 까지 &#124;&#124; 옵션 $options | 문법 표시 보완 | SAVE |
| `Command.summonFacingEntityOption\|block` | facing entity $facingEntity | — | 번역 누락 | 문구를 한국어로 |
| `Command.summonFacingPositionOption\|block` | facing position $facingPosition | — | 번역 누락 | 문구를 한국어로 |
| `Command.summonNoOrientation\|block` | no orientation | 방향 지정 없음 | 등록 확인 | — |
| `Command.summonRotation\|block` | rotation $rotation | — | 번역 누락 | 문구를 한국어로 |
| `Command.summon\|block` | SUMMON entity $entity &#124;&#124; name $nameTag &#124; position $spawnPosition &#124; orientation $orientation &#124; spawn event $spawnEvent | SUMMON 엔티티 $entity &#124;&#124; 이름표 $nameTag &#124; 위치 $spawnPosition &#124; 방향 $orientation &#124; 생성 이벤트 $spawnEvent | 등록 확인 | — |
| `Command.tagAdd\|block` | add tag $name | 태그 $name 추가 | 등록 확인 | — |
| `Command.tagList\|block` | list tags | — | 번역 누락 | LIST |
| `Command.tagRemove\|block` | remove tag $name | — | 번역 누락 | 문구를 한국어로 |
| `Command.tag\|block` | TAG target $target action $action | — | 번역 누락 | TAG |
| `Command.teleportDestinationPosition\|block` | position $destination | 좌표 $destination | 등록 확인 | — |
| `Command.teleportDestinationTarget\|block` | entity $destination | 엔티티 $destination | 등록 확인 | — |
| `Command.teleportFacingPositionOption\|block` | face position $facingPosition | 좌표 $facingPosition 바라보기 | 등록 확인 | — |
| `Command.teleportFacingTargetOption\|block` | face entity $facingEntity | 엔티티 $facingEntity 바라보기 | 등록 확인 | — |
| `Command.teleportNoOrientation\|block` | keep current orientation | 현재 방향 유지 | 등록 확인 | — |
| `Command.teleportRotation\|block` | rotation $rotation | 회전 $rotation | 등록 확인 | — |
| `Command.teleportUnified\|block` | TP destination $destination check for blocks $checkForBlocks &#124;&#124; target $victim &#124; orientation $orientation | TP 목적지 $destination 블록 충돌 검사 $checkForBlocks &#124;&#124; 이동 대상 $victim &#124; 방향 $orientation | 등록 확인 | — |
| `Command.tell\|block` | TELL $target message $message &#124;&#124; command alias $alias | TELL $target message $message &#124;&#124; 명령어 $alias | 문구 보완 | message → 메시지 |
| `Command.tellRaw\|block` | TELLRAW player $target message $message | — | 번역 누락 | TELLRAW |
| `Command.testForBlockCheck\|block` | TESTFORBLOCK position $position block $block &#124;&#124; states $states | TESTFORBLOCK 좌표 $position 블록 $block &#124;&#124; 상태 $states | 등록 확인 | — |
| `Command.testForBlocksCheck\|block` | TESTFORBLOCKS source from $begin to $end &#124; comparison area begins at $destination &#124;&#124; scan mode $scan | TESTFORBLOCKS 기준 영역 시작 $begin 끝 $end &#124; 비교 영역 시작 $destination &#124;&#124; 비교 방식 $scan | 등록 확인 | — |
| `Command.testForEntityCheck\|block` | TESTFOR target $target | TESTFOR 대상 확인 $target | 등록 확인 | — |
| `Command.testFor\|block` | TESTFOR check $check | TESTFOR 검사 $check | 등록 확인 | — |
| `Command.areaPreloadValue\|block` | preload $enabled | 사전 로드 $enabled | 등록 확인 | — |
| `Command.areaReferenceName\|block` | ticking area named $name | 틱 영역 이름 $name | 등록 확인 | — |
| `Command.areaReferencePosition\|block` | ticking area at $position | 좌표 $position 의 틱 영역 | 등록 확인 | — |
| `Command.tickingAreaAddRegion\|block` | TICKINGAREA add $area &#124;&#124; name $name &#124; $preload | TICKINGAREA 추가 $area &#124;&#124; 이름 $name &#124; $preload | 문법 표시 보완 | add |
| `Command.tickingAreaList\|block` | TICKINGAREA list &#124;&#124; all dimensions $allDimensions | TICKINGAREA 목록 &#124;&#124; 모든 차원 $allDimensions | 문법 표시 보완 | list / all-dimensions |
| `Command.tickingAreaPreload\|block` | TICKINGAREA preload $reference &#124;&#124; $preload | TICKINGAREA $reference 사전 로드 &#124;&#124; $preload | 문법 표시 보완 | preload |
| `Command.tickingAreaRemoveAll\|block` | TICKINGAREA remove all | TICKINGAREA 모두 삭제 | 문법 표시 보완 | remove_all |
| `Command.tickingAreaRemove\|block` | TICKINGAREA remove $reference | TICKINGAREA $reference 삭제 | 문법 표시 보완 | remove |
| `Command.dayLock\|block` | DAYLOCK &#124;&#124; lock $lock | DAYLOCK &#124;&#124; 시간 고정 $lock | 등록 확인 | — |
| `Command.timeAddTicks\|block` | TIME add ticks $ticks | TIME $ticks 틱만큼 진행 | 문법 표시 보완 | ADD |
| `Command.timeQuery\|block` | TIME query $query | TIME $query 조회 | 문법 표시 보완 | QUERY |
| `Command.timeSet\|block` | TIME set $value | TIME 시간 $value 설정 | 등록 확인 | — |
| `Command.timeValuePreset\|block` | time of day $preset | 시간대 $preset | 등록 확인 | — |
| `Command.timeValueTicks\|block` | ticks $ticks | 틱 $ticks | 등록 확인 | — |
| `Command.titleClear\|block` | clear title | — | 번역 누락 | 문구를 한국어로 |
| `Command.titleReset\|block` | reset title | — | 번역 누락 | 문구를 한국어로 |
| `Command.titleShow\|block` | show $location text $message | — | 번역 누락 | 문구를 한국어로 |
| `Command.titleTimes\|block` | times fadeIn $fadeIn stay $stay fadeOut $fadeOut | — | 번역 누락 | 문구를 한국어로 |
| `Command.title\|block` | TITLE player $target action $action | — | 번역 누락 | TITLE |
| `Command.titleRawShow\|block` | display at $location message $message | 표시 위치 $location 메시지 $message | 등록 확인 | — |
| `Command.titleRaw\|block` | TITLERAW player $target action $action | TITLERAW 플레이어 $target 동작 $action | 등록 확인 | — |
| `Command.toggleDownfall\|block` | TOGGLEDOWNFALL | TOGGLEDOWNFALL 강수 전환 | 등록 확인 | — |
| `Command.weatherDuration\|block` | duration ticks $duration | 지속 시간 $duration 틱 | 등록 확인 | — |
| `Command.weatherQuery\|block` | WEATHER query current weather | WEATHER 현재 날씨 조회 | 등록 확인 | — |
| `Command.weatherSet\|block` | WEATHER $weather &#124;&#124; $duration | WEATHER $weather &#124;&#124; $duration | 문구 보완 | 날씨 / 지속 시간 설명 추가 |
| `Command.wsServer\|block` | CONNECT / WSSERVER server $serverUri | CONNECT / WSSERVER 서버 $serverUri | 등록 확인 | — |
| `Command.xp\|block` | XP $amount $unit &#124;&#124; target $target | — | 번역 누락 | XP |

</details>

<details><summary>블록 · ExecuteOne (86개)</summary>

| 번역 키 | 영어 원문 | 현재 한국어 | 검수 결과 | 수정 참고 |
| --- | --- | --- | --- | --- |
| `MCFunctionExecuteRun.aimAssistClear\|block` | run AIMASSIST player $target clear | 실행 AIMASSIST 플레이어 $target 설정 해제 | 등록 확인 | — |
| `MCFunctionExecuteRun.aimAssistPreset\|block` | run AIMASSIST player $target preset $presetId | 실행 AIMASSIST 플레이어 $target 에 프리셋 $presetId 설정 | 등록 확인 | — |
| `MCFunctionExecuteRun.aimAssistSet\|block` | run AIMASSIST player $target set &#124;&#124; options $options | 실행 AIMASSIST 플레이어 $target 설정 &#124;&#124; 옵션 $options | 등록 확인 | — |
| `ExecuteOne.command\|block` | EXECUTE command clauses $clauses RUN $run | EXECUTE 명령의 실행 조건 $clauses RUN $run | 등록 확인 | — |
| `MCFunctionExecuteRun.camera\|block` | run CAMERA target $target action $action | 실행 CAMERA 대상 $target 동작 $action | 등록 확인 | — |
| `MCFunctionExecuteRun.cameraShakeAdd\|block` | run CAMERASHAKE add target $target &#124;&#124; $intensity $seconds $shakeType | 실행 CAMERASHAKE 대상 $target 흔들기 &#124;&#124; $intensity $seconds $shakeType | 등록 확인 | — |
| `MCFunctionExecuteRun.cameraShakeStop\|block` | run CAMERASHAKE stop &#124;&#124; target $target | 실행 CAMERASHAKE 흔들기 중지 &#124;&#124; 대상 $target | 등록 확인 | — |
| `MCFunctionExecuteRun.clear\|block` | run CLEAR &#124;&#124; target $target $item $data $maxCount | 실행 CLEAR &#124;&#124; 대상 $target $item $data $maxCount | 등록 확인 | — |
| `MCFunctionExecuteRun.clone\|block` | run CLONE begin $begin end $end destination $destination &#124;&#124; $mask $mode | 실행 CLONE 시작 $begin 끝 $end 복사 위치 $destination &#124;&#124; $mask $mode | 등록 확인 | — |
| `MCFunctionExecuteRun.controlSchemeClear\|block` | run CONTROLSCHEME player $target clear | 실행 CONTROLSCHEME 플레이어 $target 조작 방식 초기화 | 등록 확인 | — |
| `MCFunctionExecuteRun.controlSchemeSet\|block` | run CONTROLSCHEME player $target set $scheme | 실행 CONTROLSCHEME 플레이어 $target 조작 방식 $scheme 설정 | 등록 확인 | — |
| `MCFunctionExecuteRun.damageFromEntity\|block` | run DAMAGE target $target amount $amount cause $cause from $damager | 실행 DAMAGE 대상 $target 피해량 $amount 원인 $cause 공격자 $damager | 등록 확인 | — |
| `MCFunctionExecuteRun.damage\|block` | run DAMAGE target $target amount $amount &#124;&#124; cause $cause | 실행 DAMAGE 대상 $target 피해량 $amount &#124;&#124; 원인 $cause | 등록 확인 | — |
| `MCFunctionExecuteRun.dialogue\|block` | run DIALOGUE NPC $npc action $action | 실행 DIALOGUE NPC $npc 동작 $action | 등록 확인 | — |
| `MCFunctionExecuteRun.difficulty\|block` | run DIFFICULTY $difficulty | 실행 DIFFICULTY 난이도 $difficulty | 등록 확인 | — |
| `MCFunctionExecuteRun.effect\|block` | run EFFECT target $target action $action &#124;&#124; $duration $amplifier $particles | 실행 EFFECT 대상 $target 동작 $action &#124;&#124; $duration $amplifier $particles | 등록 확인 | — |
| `MCFunctionExecuteRun.enchant\|block` | run ENCHANT target $target enchantment $enchantment &#124;&#124; level $level | 실행 ENCHANT 대상 $target 마법 부여 $enchantment &#124;&#124; 레벨 $level | 등록 확인 | — |
| `MCFunctionExecuteRun.eventEntity\|block` | run EVENT entity $target trigger $eventId &#124;&#124; owner $ownerEntityId | 실행 EVENT 엔티티 $target 에 이벤트 $eventId 실행 &#124;&#124; 소유 엔티티 ID $ownerEntityId | 등록 확인 | — |
| `Command.executeAlign\|block` | align axes $axes next $next | 축 $axes 에 위치 맞추기 다음 조건 $next | 문법 표시 보완 | align |
| `Command.executeAnchored\|block` | anchored $anchor next $next | 기준점을 $anchor 로 설정 다음 조건 $next | 문법 표시 보완 | anchored |
| `Command.executeEnd\|block` | no more execute clauses | 추가 실행 조건 없음 | 등록 확인 | — |
| `Command.executeEntityContext\|block` | $mode entity $target next $next | $mode 엔티티 $target 다음 조건 $next | 등록 확인 | — |
| `Command.executeFacingEntity\|block` | facing entity $target anchor $anchor next $next | 엔티티 $target 의 $anchor 바라보기 다음 조건 $next | 문법 표시 보완 | facing entity |
| `Command.executeIfBlockStates\|block` | $mode block at $position block $block states $states next $next | $mode 좌표 $position 의 블록 $block 상태 $states 다음 조건 $next | 문법 표시 보완 | block |
| `Command.executeIfBlocks\|block` | $mode blocks from $begin to $end destination $dest mode $scan next $next | $mode 영역 $begin 부터 $end 비교 위치 $dest 비교 방식 $scan 다음 조건 $next | 문법 표시 보완 | blocks |
| `Command.executeIfBlock\|block` | $mode block at $position block $block next $next | $mode 좌표 $position 의 블록 $block 다음 조건 $next | 문법 표시 보완 | block |
| `Command.executeIfEntity\|block` | $mode entity $target next $next | $mode 엔티티 $target 다음 조건 $next | 문법 표시 보완 | entity |
| `Command.executeIfScoreCompare\|block` | $mode score target $target objective $objective comparator $operation source $source objective $sourceObjective next $next | $mode 대상 $target 의 목표 $objective 점수 $operation 비교 대상 $source 의 목표 $sourceObjective 다음 조건 $next | 문법 표시 보완 | score |
| `Command.executeIfScore\|block` | $mode score target $target objective $objective matches $range next $next | $mode 대상 $target 의 목표 $objective 점수가 범위 $range 에 속함 다음 조건 $next | 문법 표시 보완 | score / matches |
| `Command.executeIn\|block` | in $dimension next $next | 차원 $dimension 에서 실행 다음 조건 $next | 문법 표시 보완 | in |
| `Command.executePositionContext\|block` | $mode $position next $next | $mode 좌표 $position 다음 조건 $next | 등록 확인 | — |
| `Command.executeRotated\|block` | rotated $rotation next $next | 회전 $rotation 으로 실행 다음 조건 $next | 문법 표시 보완 | rotated |
| `Command.executeTargetContext\|block` | $mode entity $target next $next | $mode 엔티티 $target 다음 조건 $next | 등록 확인 | — |
| `MCFunctionExecuteRun.fillFull\|block` | run FILL from $from to $to block $block &#124;&#124; $states $handling | 실행 FILL 시작 $from 끝 $to 블록 $block &#124;&#124; $states $handling | 등록 확인 | — |
| `MCFunctionExecuteRun.fog\|block` | run FOG player $target action $action | 실행 FOG 플레이어 $target 동작 $action | 등록 확인 | — |
| `MCFunctionExecuteRun.mcfunction\|block` | run FUNCTION $functionId | 실행 FUNCTION 함수 $functionId | 등록 확인 | — |
| `MCFunctionExecuteRun.gamemode\|block` | run GAMEMODE $mode &#124;&#124; target $target | 실행 GAMEMODE 모드 $mode &#124;&#124; 대상 $target | 등록 확인 | — |
| `MCFunctionExecuteRun.gamerule\|block` | run GAMERULE $action | 실행 GAMERULE 동작 $action | 등록 확인 | — |
| `MCFunctionExecuteRun.giveFull\|block` | run GIVE target $target item $item &#124;&#124; $count $data $components | 실행 GIVE 대상 $target 아이템 $item &#124;&#124; $count $data $components | 등록 확인 | — |
| `MCFunctionExecuteRun.hud\|block` | run HUD target $target $visibility &#124;&#124; element $element | 실행 HUD 대상 $target 표시 상태 $visibility &#124;&#124; 요소 $element | 등록 확인 | — |
| `MCFunctionExecuteRun.inputPermission\|block` | run INPUTPERMISSION target $target permission $permission state $state | 실행 INPUTPERMISSION 대상 $target 입력 권한 $permission 상태 $state | 등록 확인 | — |
| `MCFunctionExecuteRun.kill\|block` | run KILL &#124;&#124; target $target | 실행 KILL &#124;&#124; 대상 $target | 등록 확인 | — |
| `MCFunctionExecuteRun.locateBiome\|block` | run LOCATE BIOME $biome | 실행 LOCATE 생물군계 $biome | 문법 표시 보완 | BIOME |
| `MCFunctionExecuteRun.locateStructure\|block` | run LOCATE STRUCTURE $structure &#124;&#124; $options | 실행 LOCATE 구조물 $structure &#124;&#124; $options | 문법 표시 보완 | STRUCTURE |
| `MCFunctionExecuteRun.loot\|block` | run LOOT destination $destination source $source | 실행 LOOT 목적지 $destination 출처 $source | 등록 확인 | — |
| `MCFunctionExecuteRun.me\|block` | run ME $message | 실행 ME 메시지 $message | 등록 확인 | — |
| `MCFunctionExecuteRun.mobEvent\|block` | run MOBEVENT $event &#124;&#124; value $value | 실행 MOBEVENT 이벤트 $event &#124;&#124; 값 $value | 등록 확인 | — |
| `MCFunctionExecuteRun.music\|block` | run MUSIC $operation | 실행 MUSIC 동작 $operation | 등록 확인 | — |
| `MCFunctionExecuteRun.particle\|block` | run PARTICLE $particle &#124;&#124; at $position | 실행 PARTICLE 파티클 $particle &#124;&#124; 좌표 $position | 등록 확인 | — |
| `MCFunctionExecuteRun.placeFeatureRule\|block` | run PLACE FEATURERULE $rule &#124;&#124; position $position | 실행 PLACE 기능 규칙 $rule &#124;&#124; 좌표 $position | 문법 표시 보완 | FEATURERULE |
| `MCFunctionExecuteRun.placeFeature\|block` | run PLACE FEATURE $feature &#124;&#124; position $position | 실행 PLACE 기능 $feature &#124;&#124; 좌표 $position | 문법 표시 보완 | FEATURE |
| `MCFunctionExecuteRun.placeJigsaw\|block` | run PLACE JIGSAW pool $pool target $jigsawTarget max depth $maxDepth &#124;&#124; options $options | 실행 PLACE JIGSAW 풀 $pool 대상 $jigsawTarget 최대 깊이 $maxDepth &#124;&#124; 옵션 $options | 등록 확인 | — |
| `MCFunctionExecuteRun.placeStructure\|block` | run PLACE STRUCTURE $structure &#124;&#124; options $options | 실행 PLACE 구조물 $structure &#124;&#124; 옵션 $options | 문법 표시 보완 | STRUCTURE |
| `MCFunctionExecuteRun.playAnimation\|block` | run PLAYANIMATION entity $target animation $animation &#124;&#124; options $options | 실행 PLAYANIMATION 엔티티 $target 애니메이션 $animation &#124;&#124; 옵션 $options | 등록 확인 | — |
| `MCFunctionExecuteRun.raw\|block` | run RAW COMMAND $line | 실행 직접 입력 명령 $line | 한국어 유지 | 편집 도구의 문구 |
| `MCFunctionExecuteRun.recipe\|block` | run RECIPE $action player $target recipe $recipe | 실행 RECIPE $action 플레이어 $target 조합법 $recipe | 등록 확인 | — |
| `MCFunctionExecuteRun.ride\|block` | run RIDE target $target action $action | 실행 RIDE 대상 $target 동작 $action | 등록 확인 | — |
| `ExecuteOne.execute\|block` | EXECUTE clauses $clauses RUN $run | EXECUTE 실행 조건 $clauses RUN $run | 등록 확인 | — |
| `MCFunctionExecuteRun.say\|block` | run SAY $message | 실행 SAY 메시지 $message | 등록 확인 | — |
| `MCFunctionExecuteRun.scoreboard\|block` | run SCOREBOARD $action | 실행 SCOREBOARD $action | 등록 확인 | — |
| `MCFunctionExecuteRun.scriptEvent\|block` | run SCRIPTEVENT ID $messageId message $message | 실행 SCRIPTEVENT ID $messageId 메시지 $message | 등록 확인 | — |
| `MCFunctionExecuteRun.setblockFull\|block` | run SETBLOCK position $position block $block &#124;&#124; $states $mode | 실행 SETBLOCK 좌표 $position 블록 $block &#124;&#124; $states $mode | 등록 확인 | — |
| `MCFunctionExecuteRun.setWorldSpawn\|block` | run SETWORLDSPAWN &#124;&#124; position $position | 실행 SETWORLDSPAWN &#124;&#124; 월드 스폰 좌표 $position | 등록 확인 | — |
| `MCFunctionExecuteRun.playSound\|block` | run PLAYSOUND $sound &#124;&#124; target $target position $position $volume $pitch $minimumVolume | 실행 PLAYSOUND 소리 $sound &#124;&#124; 대상 $target 좌표 $position $volume $pitch $minimumVolume | 등록 확인 | — |
| `MCFunctionExecuteRun.stopSound\|block` | run STOPSOUND $target &#124;&#124; sound $sound | 실행 STOPSOUND 대상 $target &#124;&#124; 소리 $sound | 등록 확인 | — |
| `MCFunctionExecuteRun.clearSpawnpoint\|block` | run CLEARSPAWNPOINT &#124;&#124; target $target | 실행 CLEARSPAWNPOINT 개인 스폰 해제 &#124;&#124; 대상 $target | 등록 확인 | — |
| `MCFunctionExecuteRun.spawnpoint\|block` | run SPAWNPOINT &#124;&#124; target $target position $position | 실행 SPAWNPOINT &#124;&#124; 대상 $target 개인 스폰 좌표 $position | 등록 확인 | — |
| `MCFunctionExecuteRun.spreadPlayers\|block` | run SPREADPLAYERS center x $x z $z minimum distance $minimumDistance max range $maxRange target $target &#124;&#124; max height $maxHeight | 실행 SPREADPLAYERS 중심 X $x Z $z 최소 간격 $minimumDistance 최대 범위 $maxRange 대상 $target &#124;&#124; 최대 높이 $maxHeight | 등록 확인 | — |
| `MCFunctionExecuteRun.structureDelete\|block` | run STRUCTURE DELETE $name | 실행 STRUCTURE 삭제 $name | 문법 표시 보완 | DELETE |
| `MCFunctionExecuteRun.structureLoad\|block` | run STRUCTURE LOAD $name at $to &#124;&#124; options $options | 실행 STRUCTURE 불러오기 $name 좌표 $to &#124;&#124; 옵션 $options | 문법 표시 보완 | LOAD |
| `MCFunctionExecuteRun.structureSave\|block` | run STRUCTURE SAVE $name from $from to $to &#124;&#124; options $options | 실행 STRUCTURE 저장 $name 범위 $from 부터 $to 까지 &#124;&#124; 옵션 $options | 문법 표시 보완 | SAVE |
| `MCFunctionExecuteRun.summonAdvanced\|block` | run SUMMON ADVANCED entity $entity at $spawnPosition orientation $orientation &#124;&#124; spawn event $spawnEvent name $nameTag | 실행 SUMMON 고급 엔티티 $entity 좌표 $spawnPosition 방향 $orientation &#124;&#124; 소환 이벤트 $spawnEvent 이름 $nameTag | 등록 확인 | — |
| `MCFunctionExecuteRun.summonSimpleFull\|block` | run SUMMON entity $entity &#124;&#124; name $nameTag at $spawnPosition | 실행 SUMMON 엔티티 $entity &#124;&#124; 이름 $nameTag 좌표 $spawnPosition | 등록 확인 | — |
| `MCFunctionExecuteRun.tagAction\|block` | run TAG target $target action $action | 실행 TAG 대상 $target 동작 $action | 등록 확인 | — |
| `MCFunctionExecuteRun.tagList\|block` | run TAG target $target LIST | 실행 TAG 대상 $target 태그 목록 | 문법 표시 보완 | LIST |
| `MCFunctionExecuteRun.teleportSelf\|block` | run TP destination $destination check blocks $checkForBlocks &#124;&#124; $orientation | 실행 TP 목적지 $destination 블록 확인 $checkForBlocks &#124;&#124; $orientation | 등록 확인 | — |
| `MCFunctionExecuteRun.teleportTargetReference\|block` | run TP TARGET victim $victim destination $destination check blocks $checkForBlocks &#124;&#124; $orientation | 실행 TP 대상 $victim 목적지 $destination 블록 확인 $checkForBlocks &#124;&#124; $orientation | 등록 확인 | — |
| `MCFunctionExecuteRun.tell\|block` | run TELL $target message $message &#124;&#124; command alias $alias | 실행 TELL 대상 $target 메시지 $message &#124;&#124; 명령어 $alias | 등록 확인 | — |
| `MCFunctionExecuteRun.dayLock\|block` | run DAYLOCK &#124;&#124; lock $lock | 실행 DAYLOCK &#124;&#124; 시간 고정 $lock | 등록 확인 | — |
| `MCFunctionExecuteRun.timeAddTicks\|block` | run TIME add ticks $ticks | 실행 TIME $ticks 틱만큼 진행 | 문법 표시 보완 | ADD |
| `MCFunctionExecuteRun.timeQuery\|block` | run TIME query $query | 실행 TIME $query 조회 | 문법 표시 보완 | QUERY |
| `MCFunctionExecuteRun.timeSetPreset\|block` | run TIME set $preset | 실행 TIME 시간대를 $preset 으로 설정 | 문법 표시 보완 | SET |
| `MCFunctionExecuteRun.timeSetTicks\|block` | run TIME set ticks $ticks | 실행 TIME 시간을 $ticks 틱으로 설정 | 문법 표시 보완 | SET |
| `MCFunctionExecuteRun.toggleDownfall\|block` | run TOGGLEDOWNFALL | 실행 TOGGLEDOWNFALL 강수 전환 | 등록 확인 | — |
| `MCFunctionExecuteRun.weather\|block` | run WEATHER $weather &#124;&#124; duration $duration | 실행 WEATHER $weather &#124;&#124; 지속 시간 $duration | 등록 확인 | — |
| `MCFunctionExecuteRun.xp\|block` | run XP $amount $unit &#124;&#124; target $target | 실행 XP 양 $amount 단위 $unit &#124;&#124; 대상 $target | 등록 확인 | — |

</details>

<details><summary>블록 · Education (31개)</summary>

| 번역 키 | 영어 원문 | 현재 한국어 | 검수 결과 | 수정 참고 |
| --- | --- | --- | --- | --- |
| `Command.abilityQuery\|block` | query abilities &#124;&#124; name $ability | — | 번역 누락 | 문구를 한국어로 |
| `Command.abilitySet\|block` | set ability $ability to $value | — | 번역 누락 | 문구를 한국어로 |
| `Command.ability\|block` | ABILITY player $target action $action | — | 번역 누락 | ABILITY |
| `Command.agentCollect\|block` | AGENT collect items &#124;&#124; item $itemId | AGENT 아이템 수집 &#124;&#124; 아이템 $itemId | 등록 확인 | — |
| `Command.agentCreate\|block` | AGENT create | AGENT 생성 | 등록 확인 | — |
| `Command.agentDropAll\|block` | AGENT drop all items $direction | AGENT 모든 아이템 버리기 방향 $direction | 등록 확인 | — |
| `Command.agentDrop\|block` | AGENT drop from slot $slot count $count direction $direction | AGENT 아이템 버리기 슬롯 $slot 개수 $count 방향 $direction | 등록 확인 | — |
| `Command.agentGetPosition\|block` | AGENT get position | AGENT 위치 조회 | 등록 확인 | — |
| `Command.agentMoveOrAct\|block` | AGENT action $action direction $direction | AGENT 동작 $action 방향 $direction | 등록 확인 | — |
| `Command.agentPlace\|block` | AGENT place from slot $slot direction $direction | AGENT 설치 슬롯 $slot 방향 $direction | 등록 확인 | — |
| `Command.agentQuerySlot\|block` | AGENT $action slot $slot | AGENT $action 슬롯 $slot | 등록 확인 | — |
| `Command.agentSense\|block` | AGENT $action direction $direction | AGENT $action 방향 $direction | 등록 확인 | — |
| `Command.agentSetItem\|block` | AGENT set item in slot $slot &#124; item $itemId &#124; count $count data value $data | AGENT 아이템 넣기 슬롯 $slot &#124; 아이템 $itemId &#124; 개수 $count 데이터 값 $data | 등록 확인 | — |
| `Command.agentTeleport\|block` | AGENT teleport to $position | AGENT 순간이동 위치 $position | 등록 확인 | — |
| `Command.agentTransfer\|block` | AGENT transfer from slot $slot count $count to slot $destinationSlot | AGENT 아이템 이동 출발 슬롯 $slot 개수 $count 도착 슬롯 $destinationSlot | 등록 확인 | — |
| `Command.agentTurn\|block` | AGENT turn $turn | AGENT 회전 $turn | 등록 확인 | — |
| `MCFunctionFields.allAgents\|block` | all agents @v $conditions | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionFields.ownAgent\|block` | my agent @c $conditions | — | 번역 누락 | 문구를 한국어로 |
| `Command.codeBuilderNavigate\|block` | CODEBUILDER assign tutorial to $target &#124; open now $autoOpen &#124; URL $url &#124;&#124; lock tutorial $lock &#124; starting editor $editor &#124; editor language $language | CODEBUILDER 튜토리얼 지정 대상 $target &#124; 즉시 열기 $autoOpen &#124; URL $url &#124;&#124; 튜토리얼 잠금 $lock &#124; 시작 편집기 $editor &#124; 편집기 표시 언어 $language | 등록 확인 | — |
| `Command.codeBuilderReset\|block` | CODEBUILDER reset for $target | CODEBUILDER 초기화 대상 $target | 등록 확인 | — |
| `Command.immutableWorld\|block` | IMMUTABLEWORLD &#124;&#124; value $value | — | 번역 누락 | IMMUTABLEWORLD |
| `Command.removeEntity\|block` | REMOVE target $target | REMOVE 대상 $target | 등록 확인 | — |
| `Command.resourceUriClearTarget\|block` | RESOURCEURI clear link $target | RESOURCEURI 링크 비우기 $target | 문법 표시 보완 | clear |
| `Command.resourceUriConfigure\|block` | RESOURCEURI set link for $target URI $uri | RESOURCEURI 설정 대상 $target URI $uri | 등록 확인 | — |
| `Command.resourceUriManage\|block` | RESOURCEURI $action | — | 번역 누락 | RESOURCEURI |
| `Command.resourceUriTargetDefault\|block` | default resource | 기본 리소스 | 문법 표시 보완 | default |
| `Command.resourceUriTargetNamed\|block` | name $name | 이름 $name | 문법 표시 보완 | named |
| `Command.takePictureSourceCamera\|block` | camera to use $camera | 촬영 카메라 $camera | 등록 확인 | — |
| `Command.takePictureSourcePosition\|block` | camera position $position | 촬영 위치 $position | 등록 확인 | — |
| `Command.takePicture\|block` | TAKEPICTURE player $player &#124;&#124; $source | TAKEPICTURE 플레이어 $player &#124;&#124; $source | 등록 확인 | — |
| `Command.worldBuilder\|block` | WORLDBUILDER toggle for executor | — | 번역 누락 | WORLDBUILDER |

</details>

<details><summary>블록 · MCFunctionFields (26개)</summary>

| 번역 키 | 영어 원문 | 현재 한국어 | 검수 결과 | 수정 참고 |
| --- | --- | --- | --- | --- |
| `MCFunctionFields.rangeMax\|block` | range $max or less | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionFields.rangeMinMax\|block` | range $min to $max | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionFields.rangeMin\|block` | range $min or more | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionPositionFields.absolute\|block` | absolute position x $x y $y z $z | 절대 좌표 X $x Y $y Z $z | 등록 확인 | — |
| `MCFunctionPositionFields.local\|block` | local position x ^$x y ^$y z ^$z | 로컬 좌표 X ^$x Y ^$y Z ^$z | 등록 확인 | — |
| `MCFunctionPositionFields.relative\|block` | relative position x ~$x y ~$y z ~$z | 상대 좌표 X ~$x Y ~$y Z ~$z | 등록 확인 | — |
| `MCFunctionRotationFields.absolute\|block` | absolute rotation yaw $yaw pitch $pitch | 절대 회전 좌우 $yaw 상하 $pitch | 등록 확인 | — |
| `MCFunctionRotationFields.relative\|block` | relative rotation yaw ~$yaw pitch ~$pitch | 상대 회전 좌우 ~$yaw 상하 ~$pitch | 등록 확인 | — |
| `MCFunctionFields.addEntityTypeCondition\|block` | type $entity&#124;exclude $exclude&#124;next $next | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionFields.addGameModeCondition\|block` | gamemode $mode&#124;exclude $exclude&#124;next $next | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionFields.addHasItemAdvancedFilter\|block` | has item details $item&#124;quantity $quantity&#124;location $location&#124;slot $slot&#124;data $data&#124;next $next | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionFields.addHasItemFilter\|block` | has item $item&#124;quantity $quantity&#124;next $next | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionFields.addNumberCondition\|block` | $conditionType value $value&#124;next $next | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionFields.addRangeCondition\|block` | $conditionType $range&#124;next $next | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionFields.addScoreFilter\|block` | score objective $objective&#124;range $range&#124;next $next | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionFields.addTextCondition\|block` | $conditionType value $value&#124;exclude $exclude&#124;next $next | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionFields.noSelectorCondition\|block` | no more conditions | 추가 조건 없음 | 등록 확인 | — |
| `MCFunctionFields.allEntities\|block` | all entities @e $conditions | 모든 엔티티 @e $conditions | 등록 확인 | — |
| `MCFunctionFields.allPlayers\|block` | all players @a $conditions | 모든 플레이어 @a $conditions | 등록 확인 | — |
| `MCFunctionFields.initiator\|block` | dialogue initiator @initiator | 대화를 시작한 플레이어 @initiator | 등록 확인 | — |
| `MCFunctionFields.namedPlayerTarget\|block` | named player $playerName | 플레이어 이름 $playerName | 등록 확인 | — |
| `MCFunctionFields.nearestEntity\|block` | nearest entity @n $conditions | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionFields.nearestPlayer\|block` | nearest player @p $conditions | 가장 가까운 플레이어 @p $conditions | 등록 확인 | — |
| `MCFunctionFields.randomPlayer\|block` | random player @r $conditions | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionFields.self\|block` | self @s $conditions | 실행자 @s $conditions | 등록 확인 | — |
| `MCFunctionFields.targetSelector\|block` | target selector $selector | 대상 선택자 $selector | 등록 확인 | — |

</details>

<details><summary>블록 · DialogueOne (19개)</summary>

| 번역 키 | 영어 원문 | 현재 한국어 | 검수 결과 | 수정 참고 |
| --- | --- | --- | --- | --- |
| `DialogueOne.buttonRun\|block` | button name $name RUN $action | 버튼 이름 $name 실행 $action | 한국어 유지 | 편집 도구의 문구 |
| `DialogueOne.choice\|block` | button choice name $name run $command &#124;&#124; next command $command2 &#124; next command $command3 | 버튼 이름 $name 실행 $command &#124;&#124; 다음 명령 $command2 &#124; 다음 명령 $command3 | 한국어 유지 | 편집 도구의 문구 |
| `DialogueOne.none\|block` | no BUTTON | 버튼 없음 | 한국어 유지 | 편집 도구의 문구 |
| `DialogueOne.buttonCommandRun\|block` | button command RUN $action | 버튼 명령 실행 $action | 한국어 유지 | 편집 도구의 문구 |
| `DialogueOne.command\|block` | button command $line | 버튼 명령 $line | 한국어 유지 | 편집 도구의 문구 |
| `DialogueOne.onCloseRun\|block` | on close RUN $action | 닫을 때 실행 $action | 한국어 유지 | 편집 도구의 문구 |
| `DialogueOne.onClose\|block` | on close command $line | 닫을 때 실행할 명령 $line | 한국어 유지 | 편집 도구의 문구 |
| `DialogueOne.onOpenRun\|block` | on open RUN $action | 열 때 실행 $action | 한국어 유지 | 편집 도구의 문구 |
| `DialogueOne.onOpen\|block` | on open command $line | 열 때 실행할 명령 $line | 한국어 유지 | 편집 도구의 문구 |
| `DialogueOne.sectionCommandRun\|block` | OPEN / CLOSE command RUN $action | 장면을 열거나 닫을 때 실행 $action | 한국어 유지 | 편집 도구의 문구 |
| `DialogueOne.sectionCommand\|block` | scene OPEN / CLOSE command $line | 장면을 열거나 닫을 때 실행할 명령 $line | 한국어 유지 | 편집 도구의 문구 |
| `DialogueOne.closeNone\|block` | no CLOSE | 닫을 때 실행할 명령 없음 | 한국어 유지 | 편집 도구의 문구 |
| `DialogueOne.closeRun\|block` | CLOSE RUN $action | 닫을 때 실행 $action | 한국어 유지 | 편집 도구의 문구 |
| `DialogueOne.close\|block` | CLOSE &#124;&#124; command 1 $line1 &#124; command 2 $line2 &#124; command 3 $line3 &#124; command 4 $line4 | 닫을 때 &#124;&#124; 명령 1 $line1 &#124; 명령 2 $line2 &#124; 명령 3 $line3 &#124; 명령 4 $line4 | 한국어 유지 | 편집 도구의 문구 |
| `DialogueOne.openNone\|block` | no OPEN | 열 때 실행할 명령 없음 | 한국어 유지 | 편집 도구의 문구 |
| `DialogueOne.openRun\|block` | OPEN RUN $action | 열 때 실행 $action | 한국어 유지 | 편집 도구의 문구 |
| `DialogueOne.open\|block` | OPEN &#124;&#124; command 1 $line1 &#124; command 2 $line2 &#124; command 3 $line3 &#124; command 4 $line4 | 열 때 &#124;&#124; 명령 1 $line1 &#124; 명령 2 $line2 &#124; 명령 3 $line3 &#124; 명령 4 $line4 | 한국어 유지 | 편집 도구의 문구 |
| `DialogueOne.choices\|block` | scene choices $sceneTag NPC name $npcName text $message &#124; button 1 $choice1 &#124;&#124; button 2 $choice2 &#124; button 3 $choice3 &#124; button 4 $choice4 &#124; button 5 $choice5 &#124; button 6 $choice6 | 장면 $sceneTag NPC 이름 $npcName 텍스트 $message &#124; 버튼 1 $choice1 &#124;&#124; 버튼 2 $choice2 &#124; 버튼 3 $choice3 &#124; 버튼 4 $choice4 &#124; 버튼 5 $choice5 &#124; 버튼 6 $choice6 | 한국어 유지 | 편집 도구의 문구 |
| `DialogueOne.typed\|block` | SCENE $sceneTag NPC $npcName text $message &#124; OPEN $open &#124; CLOSE $close &#124; BUTTON 1 $button1 &#124;&#124; BUTTON 2 $button2 &#124; BUTTON 3 $button3 &#124; BUTTON 4 $button4 &#124; BUTTON 5 $button5 &#124; BUTTON 6 $button6 | 장면 $sceneTag NPC 이름 $npcName 텍스트 $message &#124; 열 때 $open &#124; 닫을 때 $close &#124; 버튼 1 $button1 &#124;&#124; 버튼 2 $button2 &#124; 버튼 3 $button3 &#124; 버튼 4 $button4 &#124; 버튼 5 $button5 &#124; 버튼 6 $button6 | 한국어 유지 | 편집 도구의 문구 |

</details>

<details><summary>블록 · MCFunctionBlockStateLibrary (18개)</summary>

| 번역 키 | 영어 원문 | 현재 한국어 | 검수 결과 | 수정 참고 |
| --- | --- | --- | --- | --- |
| `MCFunctionBlockStateLibrary.buttonPressedBit\|block` | button pressed bit $value | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionBlockStateLibrary.openBit\|block` | open bit $value | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionBlockStateLibrary.poweredBit\|block` | powered bit $value | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionBlockStateLibrary.triggeredBit\|block` | triggered bit $value | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionBlockStateLibrary.customBoolean\|block` | custom state $key boolean $value | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionBlockStateLibrary.customNumber\|block` | custom state $key number $value | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionBlockStateLibrary.customText\|block` | custom state $key text $value | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionBlockStateLibrary.cardinalDirection\|block` | cardinal direction $direction | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionBlockStateLibrary.direction\|block` | direction $direction | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionBlockStateLibrary.facingDirection\|block` | facing direction $direction | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionBlockStateLibrary.leverDirection\|block` | lever direction $direction | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionBlockStateLibrary.minecraftFacingDirection\|block` | minecraft facing direction $direction | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionBlockStateLibrary.pillarAxis\|block` | pillar axis $axis | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionBlockStateLibrary.doorHingeBit\|block` | door hinge bit $value | 문 경첩 방향 $value | 등록 확인 | — |
| `MCFunctionBlockStateLibrary.inWallBit\|block` | in wall bit $value | 벽 안쪽 $value | 등록 확인 | — |
| `MCFunctionBlockStateLibrary.upperBlockBit\|block` | upper block bit $value | 위쪽 블록 $value | 등록 확인 | — |
| `MCFunctionBlockStateLibrary.upsideDownBit\|block` | upside down bit $value | 뒤집힘 $value | 등록 확인 | — |
| `MCFunctionBlockStateLibrary.verticalHalf\|block` | vertical half $value | 위아래 절반 $value | 등록 확인 | — |

</details>

<details><summary>블록 · ExecuteC (17개)</summary>

| 번역 키 | 영어 원문 | 현재 한국어 | 검수 결과 | 수정 참고 |
| --- | --- | --- | --- | --- |
| `ExecuteC.execute\|block` | EXECUTE (C-shaped) | EXECUTE (C자형) | 등록 확인 | — |
| `ExecuteC.asEntity\|block` | as entity $target | 엔티티 $target 으로 실행 | 문법 표시 보완 | as |
| `ExecuteC.atEntity\|block` | at entity $target | 엔티티 $target 의 위치에서 | 문법 표시 보완 | at |
| `ExecuteC.ifBlocks\|block` | $mode blocks from $begin to $end destination $dest scan $scan | — | 번역 누락 | blocks |
| `ExecuteC.ifBlock\|block` | $mode block at $position block $block | — | 번역 누락 | block |
| `ExecuteC.ifEntity\|block` | $mode entity $target | $mode 엔티티 $target | 문법 표시 보완 | entity |
| `ExecuteC.ifScoreCompare\|block` | $mode score target $target objective $objective $comparison source $source source objective $sourceObjective | — | 번역 누락 | score |
| `ExecuteC.ifScore\|block` | $mode score target $target objective $objective matches $range | — | 번역 누락 | score / matches |
| `ExecuteC.inDimension\|block` | in dimension $dimension | 차원 $dimension 에서 | 문법 표시 보완 | in |
| `ExecuteC.align\|block` | align axes $axes | 축 $axes 에 위치 맞추기 | 문법 표시 보완 | align |
| `ExecuteC.anchored\|block` | anchored $anchor | 기준점을 $anchor 로 설정 | 문법 표시 보완 | anchored |
| `ExecuteC.facingEntity\|block` | facing entity $target anchor $anchor | 엔티티 $target 의 $anchor 바라보기 | 문법 표시 보완 | facing entity |
| `ExecuteC.facingPosition\|block` | facing position $position | 좌표 $position 바라보기 | 문법 표시 보완 | facing |
| `ExecuteC.positioned\|block` | positioned $position | 좌표 $position 을 실행 위치로 | 문법 표시 보완 | positioned |
| `ExecuteC.rotated\|block` | rotated $rotation | 회전 $rotation 으로 실행 | 문법 표시 보완 | rotated |
| `ExecuteC.runC\|block` | RUN (C-shaped) | RUN (C자형) | 등록 확인 | — |
| `ExecuteC.clause\|block` | use single-block clause $value | 원블록 실행 조건 $value 사용 | 등록 확인 | — |

</details>

<details><summary>블록 · Preview (10개)</summary>

| 번역 키 | 영어 원문 | 현재 한국어 | 검수 결과 | 수정 참고 |
| --- | --- | --- | --- | --- |
| `Preview.diagnostics\|block` | Show diagnostics $enabled | 진단 표시 $enabled | 등록 확인 | — |
| `Preview.ready\|block` | Show preview guide | 미리보기 안내 표시 | 등록 확인 | — |
| `Preview.biomePosition\|block` | Biome position from result $result | 조회 결과 $result 의 바이옴 위치 | 등록 확인 | — |
| `Preview.packCount\|block` | Pack count from result $result | 조회 결과 $result 의 팩 개수 | 등록 확인 | — |
| `Preview.queryStatus\|block` | Status of query result $result | 조회 결과 $result 의 상태 | 등록 확인 | — |
| `Preview.readQuery\|block` | Read result of request $ticket | 조회 요청 $ticket 결과 읽기 | 등록 확인 | — |
| `Preview.requestClosestBiome\|block` | Request nearest $biome biome position | 가까운 바이옴 $biome 좌표 조회 요청 | 등록 확인 | — |
| `Preview.requestPackCount\|block` | Request $stack pack count &#124; $details | $stack 팩 개수 조회 요청 &#124; $details | 등록 확인 | — |
| `Preview.requestWeather\|block` | Request weather | 날씨 조회 요청 | 등록 확인 | — |
| `Preview.weatherText\|block` | Weather from result $result | 조회 결과 $result 의 날씨 | 등록 확인 | — |

</details>

<details><summary>블록 · ResourceText (8개)</summary>

| 번역 키 | 영어 원문 | 현재 한국어 | 검수 결과 | 수정 참고 |
| --- | --- | --- | --- | --- |
| `ResourceText.join\|block` | RawText join $first then $second | RawText $first 뒤에 $second 이어 붙이기 | 등록 확인 | — |
| `ResourceText.score\|block` | RawText score name $name objective $objective | RawText 점수 대상 $name 목표 $objective | 등록 확인 | — |
| `ResourceText.selector\|block` | RawText selector $selector | RawText 선택자 $selector | 등록 확인 | — |
| `ResourceText.plain\|block` | plain text $value | 일반 텍스트 $value | 등록 확인 | — |
| `ResourceText.text\|block` | RawText text $value | RawText 텍스트 $value | 등록 확인 | — |
| `ResourceText.translateWithRaw\|block` | translate $key with RawText $args | 번역 키 $key 에 RawText $args 삽입 | 등록 확인 | — |
| `ResourceText.translateWith\|block` | translate $key with $arg1 &#124;&#124; second $arg2 | 번역 키 $key 에 값 $arg1 삽입 &#124;&#124; 두 번째 값 $arg2 | 등록 확인 | — |
| `ResourceText.translate\|block` | translate key $key | 번역 키 $key | 등록 확인 | — |

</details>

<details><summary>블록 · DialogueC (6개)</summary>

| 번역 키 | 영어 원문 | 현재 한국어 | 검수 결과 | 수정 참고 |
| --- | --- | --- | --- | --- |
| `DialogueC.button\|block` | BUTTON (C-shaped) name $name | BUTTON (C자형) 이름 $name | 등록 확인 | — |
| `DialogueC.nextScene\|block` | next scene $sceneTag | 다음 장면 $sceneTag | 등록 확인 | — |
| `DialogueC.closeSection\|block` | CLOSE (C-shaped) when NPC dialogue closes | CLOSE (C자형) NPC 대화를 닫을 때 | 등록 확인 | — |
| `DialogueC.openSection\|block` | OPEN (C-shaped) when NPC dialogue opens | OPEN (C자형) NPC 대화를 열 때 | 등록 확인 | — |
| `DialogueC.file\|block` | Dialogue JSON file $fileId format $formatVersion | 대화 JSON 파일 $fileId 형식 $formatVersion | 등록 확인 | — |
| `DialogueC.scene\|block` | SCENE (C-shaped) $sceneTag NPC name $npcName text $message | SCENE (C자형) $sceneTag NPC 이름 $npcName 텍스트 $message | 등록 확인 | — |

</details>

<details><summary>블록 · MCFunctionItemComponents (6개)</summary>

| 번역 키 | 영어 원문 | 현재 한국어 | 검수 결과 | 수정 참고 |
| --- | --- | --- | --- | --- |
| `MCFunctionItemComponents.addCanDestroy\|block` | can destroy block $blockValue add then $components | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionItemComponents.addCanPlaceOn\|block` | can place on block $blockValue add then $components | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionItemComponents.components\|block` | no item components | 아이템 컴포넌트 없음 | 등록 확인 | — |
| `MCFunctionItemComponents.keepOnDeath\|block` | keep on death then $components | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionItemComponents.lockInInventory\|block` | lock in inventory then $components | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionItemComponents.lockInSlot\|block` | lock in slot then $components | — | 번역 누락 | 문구를 한국어로 |

</details>

<details><summary>블록 · ResourceFiles (6개)</summary>

| 번역 키 | 영어 원문 | 현재 한국어 | 검수 결과 | 수정 참고 |
| --- | --- | --- | --- | --- |
| `ResourceFiles.diagnostics\|block` | resource validation report | — | 번역 누락 | 문구를 한국어로 |
| `ResourceFiles.paths\|block` | generated resource paths | — | 번역 누락 | 문구를 한국어로 |
| `ResourceFiles.text\|block` | generated resource text $path | — | 번역 누락 | 문구를 한국어로 |
| `ResourceFiles.dialogueLocale\|block` | $language | — | 번역 누락 | 문구를 한국어로 |
| `ResourceFiles.openNpcDialogue\|block` | open NPC dialogue $sceneTag language $locale | NPC 대화 열기 $sceneTag 언어 $locale | 등록 확인 | — |
| `ResourceFiles.previewLiveDialogue\|block` | Preview dialogue from scene $sceneTag &#124;&#124; language $locale | 장면 $sceneTag 에서 대화 미리보기 &#124;&#124; 언어 $locale | 등록 확인 | — |

</details>

<details><summary>블록 · MCFunctionBlockStateFields (5개)</summary>

| 번역 키 | 영어 원문 | 현재 한국어 | 검수 결과 | 수정 참고 |
| --- | --- | --- | --- | --- |
| `MCFunctionBlockStateFields.add\|block` | state $state next $next | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionBlockStateFields.boolean\|block` | block state $key boolean $value next $next | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionBlockStateFields.none\|block` | no more block states | 추가 블록 상태 없음 | 등록 확인 | — |
| `MCFunctionBlockStateFields.number\|block` | block state $key number $value next $next | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionBlockStateFields.text\|block` | block state $key text $value next $next | — | 번역 누락 | 문구를 한국어로 |

</details>

<details><summary>블록 · FunctionFile (3개)</summary>

| 번역 키 | 영어 원문 | 현재 한국어 | 검수 결과 | 수정 참고 |
| --- | --- | --- | --- | --- |
| `FunctionFile.define\|block` | mcfunction file %name | — | 번역 누락 | 문구를 한국어로 |
| `FunctionFile.tickJson\|block` | tick.json | — | 번역 누락 | 문구를 한국어로 |
| `FunctionFile.tickValue\|block` | function %name | — | 번역 누락 | 문구를 한국어로 |

</details>

<details><summary>블록 · LanguageFile (2개)</summary>

| 번역 키 | 영어 원문 | 현재 한국어 | 검수 결과 | 수정 참고 |
| --- | --- | --- | --- | --- |
| `LanguageFile.entry\|block` | translation key $key value $value &#124;&#124; translator comment $comment | 번역 키 $key 번역문 $value &#124;&#124; 번역자 주석 $comment | 등록 확인 | — |
| `LanguageFile.define\|block` | LANG file $locale | 언어 파일 $locale | 한국어 유지 | 편집 도구의 문구 |

</details>

<details><summary>블록 · MCFunctionEnchantmentLibrary (2개)</summary>

| 번역 키 | 영어 원문 | 현재 한국어 | 검수 결과 | 수정 참고 |
| --- | --- | --- | --- | --- |
| `MCFunctionEnchantmentLibrary.custom\|block` | enchantment direct value $name | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionEnchantmentLibrary.numeric\|block` | enchantment numeric ID $id | — | 번역 누락 | 문구를 한국어로 |

</details>

<details><summary>블록 · MCFunctionAnimationControllerLibrary (1개)</summary>

| 번역 키 | 영어 원문 | 현재 한국어 | 검수 결과 | 수정 참고 |
| --- | --- | --- | --- | --- |
| `MCFunctionAnimationControllerLibrary.custom\|block` | animation controller ID $id | 애니메이션 컨트롤러 ID $id | 등록 확인 | — |

</details>

<details><summary>블록 · MCFunctionAnimationLibrary (1개)</summary>

| 번역 키 | 영어 원문 | 현재 한국어 | 검수 결과 | 수정 참고 |
| --- | --- | --- | --- | --- |
| `MCFunctionAnimationLibrary.custom\|block` | animation ID $id | 애니메이션 ID $id | 등록 확인 | — |

</details>

<details><summary>블록 · MCFunctionBlockLibrary (1개)</summary>

| 번역 키 | 영어 원문 | 현재 한국어 | 검수 결과 | 수정 참고 |
| --- | --- | --- | --- | --- |
| `MCFunctionBlockLibrary.custom\|block` | block custom id $blockId | 직접 입력한 블록 ID $blockId | 등록 확인 | — |

</details>

<details><summary>블록 · MCFunctionCameraPresetLibrary (1개)</summary>

| 번역 키 | 영어 원문 | 현재 한국어 | 검수 결과 | 수정 참고 |
| --- | --- | --- | --- | --- |
| `MCFunctionCameraPresetLibrary.custom\|block` | camera custom preset $presetId | — | 번역 누락 | 문구를 한국어로 |

</details>

<details><summary>블록 · MCFunctionEffectLibrary (1개)</summary>

| 번역 키 | 영어 원문 | 현재 한국어 | 검수 결과 | 수정 참고 |
| --- | --- | --- | --- | --- |
| `MCFunctionEffectLibrary.custom\|block` | effect direct value $effectId | — | 번역 누락 | 문구를 한국어로 |

</details>

<details><summary>블록 · MCFunctionEntityLibrary (1개)</summary>

| 번역 키 | 영어 원문 | 현재 한국어 | 검수 결과 | 수정 참고 |
| --- | --- | --- | --- | --- |
| `MCFunctionEntityLibrary.custom\|block` | entity custom id $entityId | 직접 입력한 엔티티 ID $entityId | 등록 확인 | — |

</details>

<details><summary>블록 · MCFunctionFamilyLibrary (1개)</summary>

| 번역 키 | 영어 원문 | 현재 한국어 | 검수 결과 | 수정 참고 |
| --- | --- | --- | --- | --- |
| `MCFunctionFamilyLibrary.custom\|block` | family custom $family | — | 번역 누락 | 문구를 한국어로 |

</details>

<details><summary>블록 · MCFunctionFogLibrary (1개)</summary>

| 번역 키 | 영어 원문 | 현재 한국어 | 검수 결과 | 수정 참고 |
| --- | --- | --- | --- | --- |
| `MCFunctionFogLibrary.custom\|block` | fog custom ID $id | — | 번역 누락 | 문구를 한국어로 |

</details>

<details><summary>블록 · MCFunctionGameruleLibrary (1개)</summary>

| 번역 키 | 영어 원문 | 현재 한국어 | 검수 결과 | 수정 참고 |
| --- | --- | --- | --- | --- |
| `MCFunctionGameruleLibrary.custom\|block` | gamerule direct value $ruleId | — | 번역 누락 | 문구를 한국어로 |

</details>

<details><summary>블록 · MCFunctionItemLibrary (1개)</summary>

| 번역 키 | 영어 원문 | 현재 한국어 | 검수 결과 | 수정 참고 |
| --- | --- | --- | --- | --- |
| `MCFunctionItemLibrary.custom\|block` | item custom id $itemId | — | 번역 누락 | 문구를 한국어로 |

</details>

<details><summary>블록 · MCFunctionMusicLibrary (1개)</summary>

| 번역 키 | 영어 원문 | 현재 한국어 | 검수 결과 | 수정 참고 |
| --- | --- | --- | --- | --- |
| `MCFunctionMusicLibrary.custom\|block` | music direct track $trackId | — | 번역 누락 | 문구를 한국어로 |

</details>

<details><summary>블록 · MCFunctionParticleLibrary (1개)</summary>

| 번역 키 | 영어 원문 | 현재 한국어 | 검수 결과 | 수정 참고 |
| --- | --- | --- | --- | --- |
| `MCFunctionParticleLibrary.custom\|block` | particle custom id $particleId | — | 번역 누락 | 문구를 한국어로 |

</details>

<details><summary>블록 · MCFunctionSoundLibrary (1개)</summary>

| 번역 키 | 영어 원문 | 현재 한국어 | 검수 결과 | 수정 참고 |
| --- | --- | --- | --- | --- |
| `MCFunctionSoundLibrary.custom\|block` | sound direct id $soundId | — | 번역 누락 | 문구를 한국어로 |

</details>

<details><summary>메뉴 선언 (34개)</summary>

| 번역 키 | 영어 원문 | 현재 한국어 | 검수 결과 | 수정 참고 |
| --- | --- | --- | --- | --- |
| `DialogueButton\|block` | DIALOGUE BUTTON | — | 번역 누락 | 문구를 한국어로 |
| `DialogueC\|block` | DIALOGUE C-shaped blocks | DIALOGUE C자형 | 등록 확인 | — |
| `DialogueEvent\|block` | DIALOGUE EVENT | — | 번역 누락 | 문구를 한국어로 |
| `DialogueFile\|block` | DIALOGUE FILE | 대화 파일 | 등록 확인 | — |
| `DialogueOne\|block` | DIALOGUE single block | DIALOGUE 원블록 | 등록 확인 | — |
| `DialogueScene\|block` | DIALOGUE SCENE | — | 번역 누락 | 문구를 한국어로 |
| `Education\|block` | EDUCATION | — | 번역 누락 | 문구를 한국어로 |
| `ExecuteC\|block` | EXECUTE C-shaped blocks | EXECUTE C자형 | 등록 확인 | — |
| `ExecuteOne\|block` | EXECUTE single block | EXECUTE 원블록 | 등록 확인 | — |
| `LanguageFile\|block` | LANG FILE | 언어 파일 (LANG) | 등록 확인 | — |
| `MCFunctionAnimationControllerLibrary\|block` | ANIMATION CONTROLLER | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionAnimationLibrary\|block` | ANIMATION ID | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionBlockLibrary\|block` | BLOCK ID | 블록 ID | 등록 확인 | — |
| `MCFunctionBlockStateFields\|block` | BLOCK STATES | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionBlockStateLibrary\|block` | BLOCK STATE LIBRARY | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionCameraPresetLibrary\|block` | CAMERA PRESET | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionEffectLibrary\|block` | EFFECT ID | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionEnchantmentLibrary\|block` | ENCHANTMENT ID | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionEntityLibrary\|block` | ENTITY ID | 엔티티 ID | 등록 확인 | — |
| `MCFunctionFamilyLibrary\|block` | FAMILY | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionFields\|block` | SELECTORS, COORDINATES AND ROTATION | 선택자·좌표·회전 | 등록 확인 | — |
| `MCFunctionFogLibrary\|block` | FOG ID | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionGameruleLibrary\|block` | GAMERULE ID | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionItemComponents\|block` | ITEM | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionItemLibrary\|block` | ITEM ID | 아이템 ID | 등록 확인 | — |
| `MCFunctionLiveQuery\|block` | LIVE QUERY | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionMusicLibrary\|block` | MUSIC TRACK | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionParticleLibrary\|block` | PARTICLE ID | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionSoundLibrary\|block` | SOUND ID | — | 번역 누락 | 문구를 한국어로 |
| `Preview\|block` | PREVIEW | 미리보기 | 등록 확인 | — |
| `QueryReadback\|block` | QUERY RESULT | — | 번역 누락 | 문구를 한국어로 |
| `ResourceFiles\|block` | RESOURCE OUTPUT | — | 번역 누락 | 문구를 한국어로 |
| `ResourceText\|block` | RAW TEXT | — | 번역 누락 | 문구를 한국어로 |
| `RuntimeBridge\|block` | RUNTIME BRIDGE | — | 번역 누락 | 문구를 한국어로 |

</details>

<details><summary>드롭다운 항목 (327개)</summary>

| 번역 키 | 영어 원문 | 현재 한국어 | 검수 결과 | 수정 참고 |
| --- | --- | --- | --- | --- |
| `Command.AgentMovementAction.Attack\|block` | attack | 공격 | 등록 확인 | — |
| `Command.AgentMovementAction.Destroy\|block` | destroy block | 블록 파괴 | 등록 확인 | — |
| `Command.AgentMovementAction.Interact\|block` | interact | 상호작용 | 등록 확인 | — |
| `Command.AgentMovementAction.Move\|block` | move | 이동 | 등록 확인 | — |
| `Command.AgentMovementAction.Till\|block` | till | 경작 | 등록 확인 | — |
| `Command.AgentSenseAction.DetectRedstone\|block` | detect redstone | 레드스톤 감지 | 등록 확인 | — |
| `Command.AgentSenseAction.Detect\|block` | detect block | 블록 감지 | 등록 확인 | — |
| `Command.AgentSenseAction.InspectData\|block` | inspect block data | 블록 데이터 조회 | 등록 확인 | — |
| `Command.AgentSenseAction.Inspect\|block` | inspect block type | 블록 종류 조회 | 등록 확인 | — |
| `Command.AgentSlotQuery.GetItemCount\|block` | get item count | 아이템 수 조회 | 등록 확인 | — |
| `Command.AgentSlotQuery.GetItemDetail\|block` | get item type | 아이템 종류 조회 | 등록 확인 | — |
| `Command.AgentSlotQuery.GetItemSpace\|block` | get remaining space | 남은 공간 조회 | 등록 확인 | — |
| `Command.AimAssistModeChoice.Angle\|block` | angle | 각도 우선 | 등록 확인 | — |
| `Command.AimAssistModeChoice.Distance\|block` | distance | 거리 우선 | 등록 확인 | — |
| `Command.CameraEntityActionChoice.Attach\|block` | attach | 부착 | 등록 확인 | — |
| `Command.CameraEntityActionChoice.Detach\|block` | detach | 분리 | 등록 확인 | — |
| `Command.CameraEntityActionChoice.RemoveTracking\|block` | remove tracking | 추적 해제 | 등록 확인 | — |
| `Command.CameraEntityActionChoice.Track\|block` | track | 추적 | 등록 확인 | — |
| `Command.CameraFovActionChoice.Clear\|block` | clear | 초기화 | 문법 표시 보완 | fov_clear |
| `Command.CameraFovActionChoice.Set\|block` | set | 설정 | 문법 표시 보완 | fov_set |
| `Command.CameraPresetChoice.FirstPerson\|block` | first person | 1인칭 시점 | 등록 확인 | — |
| `Command.CameraPresetChoice.Free\|block` | free camera | 자유 카메라 | 등록 확인 | — |
| `Command.CameraPresetChoice.ThirdPersonFront\|block` | third person front | 3인칭 정면 시점 | 등록 확인 | — |
| `Command.CameraPresetChoice.ThirdPerson\|block` | third person | 3인칭 시점 | 등록 확인 | — |
| `Command.CameraSetMode.Default\|block` | default | 기본값 | 등록 확인 | — |
| `Command.CameraSetMode.Overrides\|block` | overrides | 개별 설정 | 등록 확인 | — |
| `Command.CameraShakeChoice.Positional\|block` | positional | 위치 | 등록 확인 | — |
| `Command.CameraShakeChoice.Rotational\|block` | rotational | 회전 | 등록 확인 | — |
| `Command.ControlSchemeChoice.CameraRelativeStrafe\|block` | camera relative strafe | 카메라 기준 횡이동 | 등록 확인 | — |
| `Command.ControlSchemeChoice.CameraRelative\|block` | camera relative | 카메라 기준 | 등록 확인 | — |
| `Command.ControlSchemeChoice.LockedPlayerRelativeStrafe\|block` | locked player relative strafe | 플레이어 기준 고정 횡이동 | 등록 확인 | — |
| `Command.ControlSchemeChoice.PlayerRelativeStrafe\|block` | player relative strafe | 플레이어 기준 횡이동 | 등록 확인 | — |
| `Command.ControlSchemeChoice.PlayerRelative\|block` | player relative | 플레이어 기준 | 등록 확인 | — |
| `Command.ControlSchemeSetting.CameraRelativeStrafe\|block` | camera-relative strafe | 카메라 기준 스트레이프 | 등록 확인 | — |
| `Command.ControlSchemeSetting.CameraRelative\|block` | camera-relative | 카메라 기준 | 등록 확인 | — |
| `Command.ControlSchemeSetting.Clear\|block` | reset | 초기화 | 등록 확인 | — |
| `Command.ControlSchemeSetting.LockedPlayerRelativeStrafe\|block` | locked player-relative strafe | 고정 플레이어 기준 스트레이프 | 등록 확인 | — |
| `Command.ControlSchemeSetting.PlayerRelativeStrafe\|block` | player-relative strafe | 플레이어 기준 스트레이프 | 등록 확인 | — |
| `Command.ControlSchemeSetting.PlayerRelative\|block` | player-relative | 플레이어 기준 | 등록 확인 | — |
| `Command.DifficultyChoice.Easy\|block` | easy | 쉬움 | 등록 확인 | — |
| `Command.DifficultyChoice.Hard\|block` | hard | 어려움 | 등록 확인 | — |
| `Command.DifficultyChoice.Normal\|block` | normal | 보통 | 등록 확인 | — |
| `Command.DifficultyChoice.Peaceful\|block` | peaceful | 평화로움 | 등록 확인 | — |
| `Command.ExecuteAnchorChoice.Eyes\|block` | eyes | 눈 | 등록 확인 | — |
| `Command.ExecuteAnchorChoice.Feet\|block` | feet | 발 | 등록 확인 | — |
| `Command.ExecuteCompareChoice.Equal\|block` | = | — | 기호·별칭 유지 | = |
| `Command.ExecuteCompareChoice.GreaterOrEqual\|block` | >= | — | 기호·별칭 유지 | >= |
| `Command.ExecuteCompareChoice.Greater\|block` | > | — | 기호·별칭 유지 | > |
| `Command.ExecuteCompareChoice.LessOrEqual\|block` | <= | — | 기호·별칭 유지 | <= |
| `Command.ExecuteCompareChoice.Less\|block` | < | — | 기호·별칭 유지 | < |
| `Command.ExecuteDimensionChoice.Nether\|block` | nether | 네더 | 등록 확인 | — |
| `Command.ExecuteDimensionChoice.Overworld\|block` | overworld | 오버월드 | 등록 확인 | — |
| `Command.ExecuteDimensionChoice.TheEnd\|block` | the_end | 엔드 | 등록 확인 | — |
| `Command.ExecuteEntityContextMode.PositionedAs\|block` | positioned as | 대상의 좌표 사용 | 문법 표시 보완 | positioned as |
| `Command.ExecuteEntityContextMode.RotatedAs\|block` | rotated as | 대상의 방향 사용 | 문법 표시 보완 | rotated as |
| `Command.ExecutePolarity.If\|block` | if | 조건이 맞으면 | 문법 표시 보완 | if |
| `Command.ExecutePolarity.Unless\|block` | unless | 조건이 맞지 않으면 | 문법 표시 보완 | unless |
| `Command.ExecutePositionContextMode.FacingPosition\|block` | facing position | 좌표 바라보기 | 문법 표시 보완 | facing |
| `Command.ExecutePositionContextMode.Positioned\|block` | positioned | 좌표 지정 | 문법 표시 보완 | positioned |
| `Command.ExecuteScanChoice.All\|block` | all | 공기 포함 | 등록 확인 | — |
| `Command.ExecuteScanChoice.Masked\|block` | masked | 기준 영역의 공기 무시 | 등록 확인 | — |
| `Command.ExecuteTargetContextMode.As\|block` | as | 대상으로 실행 | 문법 표시 보완 | as |
| `Command.ExecuteTargetContextMode.At\|block` | at | 대상의 위치에서 실행 | 문법 표시 보완 | at |
| `Command.GameTestManageAction.ClearAll\|block` | clear all | 모두 지우기 | 문법 표시 보완 | clearall |
| `Command.GameTestManageAction.StopAll\|block` | stop all | 모두 중단 | 문법 표시 보완 | stopall |
| `Command.GameTestNearbyTarget.Nearby\|block` | nearby tests | 주변 테스트 | 문법 표시 보완 | runthese |
| `Command.GameTestNearbyTarget.ThisTest\|block` | this test | 이 테스트 | 문법 표시 보완 | runthis |
| `Command.GameTestSetMode.Once\|block` | once | 한 번 | 문법 표시 보완 | runset |
| `Command.GameTestSetMode.UntilFailure\|block` | until failure | 실패할 때까지 | 문법 표시 보완 | runsetuntilfail |
| `Command.HudElementChoice.AirBubbles\|block` | air bubbles | 공기 방울 | 등록 확인 | — |
| `Command.HudElementChoice.All\|block` | all | 모든 요소 | 등록 확인 | — |
| `Command.HudElementChoice.Armor\|block` | armor | 방어력 | 등록 확인 | — |
| `Command.HudElementChoice.Crosshair\|block` | crosshair | 조준점 | 등록 확인 | — |
| `Command.HudElementChoice.Health\|block` | health | 체력 | 등록 확인 | — |
| `Command.HudElementChoice.HorseHealth\|block` | horse health | 말 체력 | 등록 확인 | — |
| `Command.HudElementChoice.Hotbar\|block` | hotbar | 단축바 | 등록 확인 | — |
| `Command.HudElementChoice.Hunger\|block` | hunger | 허기 | 등록 확인 | — |
| `Command.HudElementChoice.ItemText\|block` | item text | 아이템 텍스트 | 등록 확인 | — |
| `Command.HudElementChoice.Paperdoll\|block` | paperdoll | 캐릭터 미리보기 | 등록 확인 | — |
| `Command.HudElementChoice.ProgressBar\|block` | progress bar | 진행 표시줄 | 등록 확인 | — |
| `Command.HudElementChoice.StatusEffects\|block` | status effects | 상태 효과 | 등록 확인 | — |
| `Command.HudElementChoice.Tooltips\|block` | tooltips | 도움말 | 등록 확인 | — |
| `Command.HudElementChoice.TouchControls\|block` | touch controls | 터치 조작 | 등록 확인 | — |
| `Command.HudVisibilityChoice.Hide\|block` | hide | 숨기기 | 등록 확인 | — |
| `Command.HudVisibilityChoice.Reset\|block` | reset | 초기화 | 등록 확인 | — |
| `Command.InputPermissionChoice.Camera\|block` | camera | 카메라 | 등록 확인 | — |
| `Command.InputPermissionChoice.Dismount\|block` | dismount | 내리기 | 등록 확인 | — |
| `Command.InputPermissionChoice.Jump\|block` | jump | 점프 | 등록 확인 | — |
| `Command.InputPermissionChoice.LateralMovement\|block` | lateral movement | 좌우 이동 | 등록 확인 | — |
| `Command.InputPermissionChoice.Mount\|block` | mount | 타기 | 등록 확인 | — |
| `Command.InputPermissionChoice.MoveBackward\|block` | move backward | 뒤로 이동 | 등록 확인 | — |
| `Command.InputPermissionChoice.MoveForward\|block` | move forward | 앞으로 이동 | 등록 확인 | — |
| `Command.InputPermissionChoice.MoveLeft\|block` | move left | 왼쪽으로 이동 | 등록 확인 | — |
| `Command.InputPermissionChoice.MoveRight\|block` | move right | 오른쪽으로 이동 | 등록 확인 | — |
| `Command.InputPermissionChoice.Movement\|block` | movement | 이동 | 등록 확인 | — |
| `Command.InputPermissionChoice.Sneak\|block` | sneak | 웅크리기 | 등록 확인 | — |
| `Command.InputStateChoice.Disabled\|block` | disabled | 금지 | 등록 확인 | — |
| `Command.InputStateChoice.Enabled\|block` | enabled | 허용 | 등록 확인 | — |
| `Command.LocateChoice.Biome\|block` | biome | 바이옴 | 등록 확인 | — |
| `Command.LocateChoice.Structure\|block` | structure | 구조물 | 등록 확인 | — |
| `Command.LootHandChoice.MainHand\|block` | mainhand | 주 손 | 등록 확인 | — |
| `Command.LootHandChoice.OffHand\|block` | offhand | 보조 손 | 등록 확인 | — |
| `Command.MusicPlaybackChoice.Play\|block` | play | 재생 | 등록 확인 | — |
| `Command.MusicPlaybackChoice.Queue\|block` | queue | 재생 대기열에 추가 | 등록 확인 | — |
| `Command.MusicRepeatChoice.Loop\|block` | loop | 반복 재생 | 등록 확인 | — |
| `Command.MusicRepeatChoice.PlayOnce\|block` | play once | 한 번 재생 | 등록 확인 | — |
| `Command.OperatorAction.Grant\|block` | grant | 부여 | 등록 확인 | — |
| `Command.OperatorAction.Revoke\|block` | remove | 해제 | 등록 확인 | — |
| `Command.PlaceFeatureKind.FeatureRule\|block` | feature rule | 기능 규칙 | 등록 확인 | — |
| `Command.PlaceFeatureKind.Feature\|block` | feature | 기능 | 등록 확인 | — |
| `Command.ReloadChoice.All\|block` | all | 전체 (all) | 등록 확인 | — |
| `Command.ReloadChoice.Default\|block` | default | 기본 | 등록 확인 | — |
| `Command.ResourceUriManageAction.Clear\|block` | clear all links | 모든 링크 초기화 | 문법 표시 보완 | clear |
| `Command.ResourceUriManageAction.Show\|block` | query (unsupported) | 조회 (미지원) | 등록 확인 | — |
| `Command.RideFillChoice.IfGroupFits\|block` | if group fits | 모두 탑승할 수 있을 때 | 등록 확인 | — |
| `Command.RideFillChoice.UntilFull\|block` | until full | 가득 찰 때까지 | 등록 확인 | — |
| `Command.RideSummonRuleChoice.NoRideChange\|block` | no ride change | 탈것 유지 | 등록 확인 | — |
| `Command.RideSummonRuleChoice.ReassignRides\|block` | reassign rides | 탈것 변경 | 등록 확인 | — |
| `Command.RideSummonRuleChoice.SkipRiders\|block` | skip riders | 이미 탑승한 대상 제외 | 등록 확인 | — |
| `Command.RideTeleportChoice.Rider\|block` | teleport rider | 탑승자 순간이동 | 등록 확인 | — |
| `Command.RideTeleportChoice.Ride\|block` | teleport ride | 탈것 순간이동 | 등록 확인 | — |
| `Command.ScheduleCancelScope.All\|block` | all scheduled runs | 모든 실행 예약 | 문법 표시 보완 | clear |
| `Command.ScheduleCancelScope.Area\|block` | runs when an area loads | 영역 로드 시 실행 예약 | 문법 표시 보완 | on_area_loaded clear function |
| `Command.ScheduleCancelScope.Delay\|block` | delayed runs | 지연 실행 예약 | 문법 표시 보완 | delay clear |
| `Command.ScoreboardDisplaySortMode.Ascending\|block` | ascending | 오름차순 | 등록 확인 | — |
| `Command.ScoreboardDisplaySortMode.Descending\|block` | descending | 내림차순 | 등록 확인 | — |
| `Command.ScoreboardDisplaySortMode.None\|block` | no sorting | 정렬 없음 | 등록 확인 | — |
| `Command.ScoreboardNumberMode.Add\|block` | add | 더하기 | 등록 확인 | — |
| `Command.ScoreboardNumberMode.Remove\|block` | remove | 빼기 | 등록 확인 | — |
| `Command.ScoreboardNumberMode.Set\|block` | set | 설정 | 등록 확인 | — |
| `Command.ScoreboardObjectiveEditChoice.Add\|block` | add | 추가 | 문법 표시 보완 | add |
| `Command.ScoreboardObjectiveEditChoice.Remove\|block` | remove | 삭제 | 문법 표시 보완 | remove |
| `Command.ScoreboardOperatorChoice.Add\|block` | += | — | 번역 누락 | 문구를 한국어로 |
| `Command.ScoreboardOperatorChoice.Assign\|block` | = | — | 기호·별칭 유지 | = |
| `Command.ScoreboardOperatorChoice.Divide\|block` | /= | — | 번역 누락 | 문구를 한국어로 |
| `Command.ScoreboardOperatorChoice.Maximum\|block` | > (maximum) | > (최댓값) | 등록 확인 | — |
| `Command.ScoreboardOperatorChoice.Minimum\|block` | < (minimum) | < (최솟값) | 등록 확인 | — |
| `Command.ScoreboardOperatorChoice.Modulo\|block` | %= | — | 번역 누락 | 문구를 한국어로 |
| `Command.ScoreboardOperatorChoice.Multiply\|block` | *= | — | 번역 누락 | 문구를 한국어로 |
| `Command.ScoreboardOperatorChoice.Subtract\|block` | -= | — | 번역 누락 | 문구를 한국어로 |
| `Command.ScoreboardOperatorChoice.Swap\|block` | >< (swap) | >< (교환) | 등록 확인 | — |
| `Command.ScoreboardSlotChoice.BelowName\|block` | belowname | 이름 아래 | 등록 확인 | — |
| `Command.ScoreboardSlotChoice.List\|block` | list | 플레이어 목록 | 등록 확인 | — |
| `Command.ScoreboardSlotChoice.Sidebar\|block` | sidebar | 사이드바 | 등록 확인 | — |
| `Command.ScoreboardSortChoice.Ascending\|block` | ascending | 오름차순 | 등록 확인 | — |
| `Command.ScoreboardSortChoice.Descending\|block` | descending | 내림차순 | 등록 확인 | — |
| `Command.ScriptCaptureKind.Diagnostics\|block` | diagnostics capture | 진단 기록 | 등록 확인 | — |
| `Command.ScriptCaptureKind.Profiler\|block` | profiling | 성능 측정 | 등록 확인 | — |
| `Command.TestForScanChoice.All\|block` | include air | 공기 포함 | 등록 확인 | — |
| `Command.TestForScanChoice.Masked\|block` | ignore air in the source area | 기준 영역의 공기 무시 | 등록 확인 | — |
| `Command.TimePresetChoice.Day\|block` | day | 낮 | 등록 확인 | — |
| `Command.TimePresetChoice.Midnight\|block` | midnight | 자정 | 등록 확인 | — |
| `Command.TimePresetChoice.Night\|block` | night | 밤 | 등록 확인 | — |
| `Command.TimePresetChoice.Noon\|block` | noon | 정오 | 등록 확인 | — |
| `Command.TimePresetChoice.Sunrise\|block` | sunrise | 일출 | 등록 확인 | — |
| `Command.TimePresetChoice.Sunset\|block` | sunset | 일몰 | 등록 확인 | — |
| `Command.TimeQueryChoice.DayTime\|block` | daytime (0-23999) | 하루 중 시간 (0–23999) | 문법 표시 보완 | daytime |
| `Command.TimeQueryChoice.Day\|block` | day (world day) | 월드 경과 일수 | 문법 표시 보완 | day |
| `Command.TimeQueryChoice.GameTime\|block` | gametime (total ticks) | 경과 시간 (총 틱) | 문법 표시 보완 | gametime |
| `Command.TitleLocationChoice.Actionbar\|block` | actionbar | — | 번역 누락 | 문구를 한국어로 |
| `Command.TitleLocationChoice.Subtitle\|block` | subtitle | — | 번역 누락 | 문구를 한국어로 |
| `Command.TitleLocationChoice.Title\|block` | title | — | 번역 누락 | 문구를 한국어로 |
| `Command.WeatherChoice.Clear\|block` | clear | 맑음 | 등록 확인 | — |
| `Command.WeatherChoice.Rain\|block` | rain | 비 | 등록 확인 | — |
| `Command.WeatherChoice.Thunder\|block` | thunder | 뇌우 | 등록 확인 | — |
| `MCFunctionAST.AgentDirection.Back\|block` | back | 뒤 | 등록 확인 | — |
| `MCFunctionAST.AgentDirection.Down\|block` | down | 아래 | 등록 확인 | — |
| `MCFunctionAST.AgentDirection.Forward\|block` | forward | 앞 | 등록 확인 | — |
| `MCFunctionAST.AgentDirection.Left\|block` | left | 왼쪽 | 등록 확인 | — |
| `MCFunctionAST.AgentDirection.Right\|block` | right | 오른쪽 | 등록 확인 | — |
| `MCFunctionAST.AgentDirection.Up\|block` | up | 위 | 등록 확인 | — |
| `MCFunctionAST.AgentTurn.Left\|block` | left | 왼쪽 | 등록 확인 | — |
| `MCFunctionAST.AgentTurn.Right\|block` | right | 오른쪽 | 등록 확인 | — |
| `MCFunctionAST.CloneMode.Force\|block` | force | 강제 | 등록 확인 | — |
| `MCFunctionAST.CloneMode.Move\|block` | move | 이동 | 등록 확인 | — |
| `MCFunctionAST.CloneMode.Normal\|block` | normal | 일반 | 등록 확인 | — |
| `MCFunctionAST.CodeBuilderEditor.Blocks\|block` | Blocks | 블록 | 등록 확인 | — |
| `MCFunctionAST.CodeBuilderEditor.JavaScript\|block` | JavaScript | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionAST.CodeBuilderEditor.Preserve\|block` | keep URL settings | URL 설정 유지 | 등록 확인 | — |
| `MCFunctionAST.CodeBuilderEditor.Python\|block` | Python | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionAST.CodeBuilderLanguage.English\|block` | English | 영어 | 등록 확인 | — |
| `MCFunctionAST.CodeBuilderLanguage.Korean\|block` | Korean | 한국어 | 등록 확인 | — |
| `MCFunctionAST.CodeBuilderLanguage.Preserve\|block` | keep URL settings | URL 설정 유지 | 등록 확인 | — |
| `MCFunctionAST.CodeBuilderLock.Off\|block` | off | 끄기 | 등록 확인 | — |
| `MCFunctionAST.CodeBuilderLock.On\|block` | on | 켜기 | 등록 확인 | — |
| `MCFunctionAST.CodeBuilderLock.Preserve\|block` | keep URL settings | URL 설정 유지 | 등록 확인 | — |
| `MCFunctionAST.GameMode.Adventure\|block` | adventure | 모험 | 등록 확인 | — |
| `MCFunctionAST.GameMode.Creative\|block` | creative | 크리에이티브 | 등록 확인 | — |
| `MCFunctionAST.GameMode.Spectator\|block` | spectator | 관전 | 등록 확인 | — |
| `MCFunctionAST.GameMode.Survival\|block` | survival | 서바이벌 | 등록 확인 | — |
| `MCFunctionAST.MobEvent.All\|block` | All mob events | 모든 몹 이벤트 | 등록 확인 | — |
| `MCFunctionAST.MobEvent.EnderDragon\|block` | Ender dragon | 엔더 드래곤 | 등록 확인 | — |
| `MCFunctionAST.MobEvent.PillagerPatrols\|block` | Pillager patrols | 약탈자 순찰대 | 등록 확인 | — |
| `MCFunctionAST.MobEvent.WanderingTrader\|block` | Wandering traders | 떠돌이 상인 | 등록 확인 | — |
| `MCFunctionAST.OptionalCommandFlag.False\|block` | false | 거짓 | 등록 확인 | — |
| `MCFunctionAST.OptionalCommandFlag.Omitted\|block` | not set | 지정 안 함 | 등록 확인 | — |
| `MCFunctionAST.OptionalCommandFlag.True\|block` | true | 참 | 등록 확인 | — |
| `MCFunctionAST.PackStackDetails.Default\|block` | basic list | 기본 목록 | 등록 확인 | — |
| `MCFunctionAST.PackStackDetails.VerboseWithoutVanilla\|block` | detailed list without built-in packs | 기본 팩을 제외한 상세 목록 | 등록 확인 | — |
| `MCFunctionAST.PackStackDetails.Verbose\|block` | detailed list | 상세 목록 | 등록 확인 | — |
| `MCFunctionAST.PackStackType.Client\|block` | client | 클라이언트 | 등록 확인 | — |
| `MCFunctionAST.PackStackType.Server\|block` | server | 서버 | 등록 확인 | — |
| `MCFunctionAST.PermissionLevel.Member\|block` | member | 구성원 | 등록 확인 | — |
| `MCFunctionAST.PermissionLevel.Operator\|block` | operator | 운영자 | 등록 확인 | — |
| `MCFunctionAST.PermissionLevel.Visitor\|block` | visitor | 방문자 | 등록 확인 | — |
| `MCFunctionAST.PlaceLiquid.ApplyWaterlogging\|block` | apply waterlogging | 물 채움 적용 | 등록 확인 | — |
| `MCFunctionAST.PlaceLiquid.IgnoreWaterlogging\|block` | ignore waterlogging | 물 채움 무시 | 등록 확인 | — |
| `MCFunctionAST.RecipeAction.Give\|block` | GIVE | 조합법 부여 | 등록 확인 | — |
| `MCFunctionAST.RecipeAction.Take\|block` | TAKE | 조합법 제거 | 등록 확인 | — |
| `MCFunctionAST.ScheduleDelayMode.Append\|block` | append | 추가 | 문법 표시 보완 | append |
| `MCFunctionAST.ScheduleDelayMode.Replace\|block` | replace | 덮어쓰기 | 문법 표시 보완 | replace |
| `MCFunctionAST.ScheduleTimeUnit.BareTicks\|block` | ticks (no suffix) | 틱 (접미사 없음) | 등록 확인 | — |
| `MCFunctionAST.ScheduleTimeUnit.Days\|block` | days (D) | 일 (D) | 등록 확인 | — |
| `MCFunctionAST.ScheduleTimeUnit.Seconds\|block` | seconds (S) | 초 (S) | 등록 확인 | — |
| `MCFunctionAST.ScheduleTimeUnit.Ticks\|block` | ticks (T) | 틱 (T) | 등록 확인 | — |
| `MCFunctionAST.ScriptCaptureAction.Start\|block` | start | 시작 | 등록 확인 | — |
| `MCFunctionAST.ScriptCaptureAction.Stop\|block` | stop | 종료 | 등록 확인 | — |
| `MCFunctionAST.SetBlockMode.Destroy\|block` | destroy | 파괴 후 배치 | 등록 확인 | — |
| `MCFunctionAST.SetBlockMode.Keep\|block` | keep | 빈 공간에만 배치 | 등록 확인 | — |
| `MCFunctionAST.SetBlockMode.Replace\|block` | replace | 교체 | 등록 확인 | — |
| `MCFunctionAST.StructureAnimationMode.BlockByBlock\|block` | block by block | 블록 단위 | 등록 확인 | — |
| `MCFunctionAST.StructureAnimationMode.LayerByLayer\|block` | layer by layer | 층 단위 | 등록 확인 | — |
| `MCFunctionAST.StructureMirror.None\|block` | none | 반전 없음 | 등록 확인 | — |
| `MCFunctionAST.StructureMirror.XZ\|block` | XZ | X축과 Z축 | 등록 확인 | — |
| `MCFunctionAST.StructureMirror.X\|block` | X | X축 | 등록 확인 | — |
| `MCFunctionAST.StructureMirror.Z\|block` | Z | Z축 | 등록 확인 | — |
| `MCFunctionAST.StructureRotation.Deg180\|block` | 180° | 180° | 등록 확인 | — |
| `MCFunctionAST.StructureRotation.Deg270\|block` | 270° | 270° | 등록 확인 | — |
| `MCFunctionAST.StructureRotation.Deg90\|block` | 90° | 90° | 등록 확인 | — |
| `MCFunctionAST.StructureRotation.None\|block` | 0° | 0° | 등록 확인 | — |
| `MCFunctionAST.StructureSaveMode.Disk\|block` | disk | 디스크 | 등록 확인 | — |
| `MCFunctionAST.StructureSaveMode.Memory\|block` | memory | 메모리 | 등록 확인 | — |
| `MCFunctionAST.TellAlias.Msg\|block` | msg | — | 기호·별칭 유지 | msg |
| `MCFunctionAST.TellAlias.Tell\|block` | tell | — | 기호·별칭 유지 | tell |
| `MCFunctionAST.TellAlias.W\|block` | w | — | 기호·별칭 유지 | w |
| `MCFunctionAST.XpUnit.Levels\|block` | levels | 레벨 | 등록 확인 | — |
| `MCFunctionAST.XpUnit.Points\|block` | points | 경험치 점수 | 등록 확인 | — |
| `MCFunctionBlockStateLibrary.CardinalDirection.East\|block` | east | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionBlockStateLibrary.CardinalDirection.North\|block` | north | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionBlockStateLibrary.CardinalDirection.South\|block` | south | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionBlockStateLibrary.CardinalDirection.West\|block` | west | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionBlockStateLibrary.DirectionIndex.D0\|block` | 0 | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionBlockStateLibrary.DirectionIndex.D1\|block` | 1 | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionBlockStateLibrary.DirectionIndex.D2\|block` | 2 | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionBlockStateLibrary.DirectionIndex.D3\|block` | 3 | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionBlockStateLibrary.FacingDirectionIndex.Down\|block` | 0 down | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionBlockStateLibrary.FacingDirectionIndex.East\|block` | 5 east | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionBlockStateLibrary.FacingDirectionIndex.North\|block` | 2 north | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionBlockStateLibrary.FacingDirectionIndex.South\|block` | 3 south | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionBlockStateLibrary.FacingDirectionIndex.Up\|block` | 1 up | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionBlockStateLibrary.FacingDirectionIndex.West\|block` | 4 west | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionBlockStateLibrary.FacingDirectionText.Down\|block` | down | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionBlockStateLibrary.FacingDirectionText.East\|block` | east | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionBlockStateLibrary.FacingDirectionText.North\|block` | north | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionBlockStateLibrary.FacingDirectionText.South\|block` | south | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionBlockStateLibrary.FacingDirectionText.Up\|block` | up | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionBlockStateLibrary.FacingDirectionText.West\|block` | west | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionBlockStateLibrary.LeverDirection.DownEastWest\|block` | down east-west | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionBlockStateLibrary.LeverDirection.DownNorthSouth\|block` | down north-south | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionBlockStateLibrary.LeverDirection.East\|block` | east | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionBlockStateLibrary.LeverDirection.North\|block` | north | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionBlockStateLibrary.LeverDirection.South\|block` | south | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionBlockStateLibrary.LeverDirection.UpEastWest\|block` | up east-west | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionBlockStateLibrary.LeverDirection.UpNorthSouth\|block` | up north-south | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionBlockStateLibrary.LeverDirection.West\|block` | west | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionBlockStateLibrary.PillarAxis.X\|block` | x | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionBlockStateLibrary.PillarAxis.Y\|block` | y | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionBlockStateLibrary.PillarAxis.Z\|block` | z | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionBlockStateLibrary.VerticalHalf.Bottom\|block` | bottom | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionBlockStateLibrary.VerticalHalf.Top\|block` | top | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionFields.BooleanLiteral.False\|block` | false | 거짓 | 등록 확인 | — |
| `MCFunctionFields.BooleanLiteral.True\|block` | true | 참 | 등록 확인 | — |
| `MCFunctionFields.HasItemLocation.Chest\|block` | chest | 흉갑 칸 | 등록 확인 | — |
| `MCFunctionFields.HasItemLocation.EnderChest\|block` | ender chest | 엔더 상자 | 등록 확인 | — |
| `MCFunctionFields.HasItemLocation.Feet\|block` | feet | 부츠 칸 | 등록 확인 | — |
| `MCFunctionFields.HasItemLocation.Head\|block` | head | 투구 칸 | 등록 확인 | — |
| `MCFunctionFields.HasItemLocation.Hotbar\|block` | hotbar | 단축바 | 등록 확인 | — |
| `MCFunctionFields.HasItemLocation.Inventory\|block` | inventory | 인벤토리 | 등록 확인 | — |
| `MCFunctionFields.HasItemLocation.Legs\|block` | legs | 각반 칸 | 등록 확인 | — |
| `MCFunctionFields.HasItemLocation.MainHand\|block` | main hand | 주 손 | 등록 확인 | — |
| `MCFunctionFields.HasItemLocation.OffHand\|block` | off hand | 보조 손 | 등록 확인 | — |
| `MCFunctionFields.SelectorGameMode.Adventure\|block` | adventure | 어드벤처 | 등록 확인 | — |
| `MCFunctionFields.SelectorGameMode.Creative\|block` | creative | 크리에이티브 | 등록 확인 | — |
| `MCFunctionFields.SelectorGameMode.Spectator\|block` | spectator | 관전자 | 등록 확인 | — |
| `MCFunctionFields.SelectorGameMode.Survival\|block` | survival | 서바이벌 | 등록 확인 | — |
| `MCFunctionFields.SelectorNumberConditionType.Count\|block` | count c | 대상 수 (c) | 등록 확인 | — |
| `MCFunctionFields.SelectorNumberConditionType.DX\|block` | dX | dX | 등록 확인 | — |
| `MCFunctionFields.SelectorNumberConditionType.DY\|block` | dY | dY | 등록 확인 | — |
| `MCFunctionFields.SelectorNumberConditionType.DZ\|block` | dZ | dZ | 등록 확인 | — |
| `MCFunctionFields.SelectorNumberConditionType.X\|block` | X | X | 등록 확인 | — |
| `MCFunctionFields.SelectorNumberConditionType.Y\|block` | Y | Y | 등록 확인 | — |
| `MCFunctionFields.SelectorNumberConditionType.Z\|block` | Z | Z | 등록 확인 | — |
| `MCFunctionFields.SelectorRangeConditionType.Distance\|block` | distance | 거리 | 등록 확인 | — |
| `MCFunctionFields.SelectorRangeConditionType.Level\|block` | level | 레벨 | 등록 확인 | — |
| `MCFunctionFields.SelectorRangeConditionType.RotationX\|block` | x rotation | X축 회전 | 등록 확인 | — |
| `MCFunctionFields.SelectorRangeConditionType.RotationY\|block` | y rotation | Y축 회전 | 등록 확인 | — |
| `MCFunctionFields.SelectorTextConditionType.Family\|block` | family | 분류 (family) | 등록 확인 | — |
| `MCFunctionFields.SelectorTextConditionType.Name\|block` | name | 이름 (name) | 등록 확인 | — |
| `MCFunctionFields.SelectorTextConditionType.Tag\|block` | tag | 태그 (tag) | 등록 확인 | — |
| `MCFunctionLiveQuery.Kind.Daytime\|block` | daytime | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionLiveQuery.Kind.GameruleBoolean\|block` | Boolean gamerule (use request gamerule block) | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionLiveQuery.Kind.GameruleInteger\|block` | integer gamerule (use request gamerule block) | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionLiveQuery.Kind.KeepInventory\|block` | keepInventory gamerule | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionLiveQuery.Kind.MyTags\|block` | my tags | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionLiveQuery.Kind.Objectives\|block` | scoreboard objectives | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionLiveQuery.Kind.OwnTagPresent\|block` | own tag present (use request own tag block) | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionLiveQuery.Kind.Participants\|block` | scoreboard participants | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionLiveQuery.Kind.Players\|block` | online players (/list) | — | 번역 누락 | 문구를 한국어로 |
| `MCFunctionLiveQuery.Kind.ScoreboardValue\|block` | scoreboard value (use request score block) | — | 번역 누락 | 문구를 한국어로 |
| `ResourceFiles.DialogueLanguage.English\|block` | English (en_US) | 영어 (en_US) | 등록 확인 | — |
| `ResourceFiles.DialogueLanguage.Korean\|block` | Korean (ko_KR) | 한국어 (ko_KR) | 등록 확인 | — |
| `RuntimeBridge.OrderedAckMode.Confirm\|block` | wait for DONE / ERROR (experimental) | — | 번역 누락 | 문구를 한국어로 |
| `RuntimeBridge.OrderedAckMode.Off\|block` | submit only (legacy P4-ORDER-2C) | — | 번역 누락 | 문구를 한국어로 |
| `RuntimeBridge.OrderedAckResult.ZeroResult\|block` | zero result (cause unconfirmed) | — | 번역 누락 | 문구를 한국어로 |
| `RuntimeBridge.OrderedAckTransport.PlayerScoreboard\|block` | player-scoped Scoreboard ACK (multiplayer) | — | 번역 누락 | 문구를 한국어로 |
| `RuntimeBridge.OrderedAckTransport.Scoreboard\|block` | Scoreboard Fake Player receipts (legacy) | — | 번역 누락 | 문구를 한국어로 |
| `RuntimeBridge.OrderedAckTransport.Tag\|block` | legacy TAG receipts | — | 번역 누락 | 문구를 한국어로 |
| `RuntimeBridge.OrderedMode.Off\|block` | original Preview (ordered batching OFF) | — | 번역 누락 | 문구를 한국어로 |
| `RuntimeBridge.OrderedMode.On\|block` | FunctionFile ordered batch (pack required, experimental) | — | 번역 누락 | 문구를 한국어로 |
| `RuntimeBridge.TagListOutputMode.Detail\|block` | DETAIL (all targets and tags) | — | 번역 누락 | 문구를 한국어로 |
| `RuntimeBridge.TagListOutputMode.Summary\|block` | SUMMARY (one line per request) | — | 번역 누락 | 문구를 한국어로 |
| `RuntimeBridge.Transport.Auto\|block` | AUTO: MakeCode + CBXCORE (requires Behavior Pack) | — | 번역 누락 | 문구를 한국어로 |
| `RuntimeBridge.Transport.CBX12Hex\|block` | CBX12 HEX (diagnostic) | — | 번역 누락 | 문구를 한국어로 |
| `RuntimeBridge.Transport.CBXCoreHex\|block` | CBXCORE HEX (diagnostic) | — | 번역 누락 | 문구를 한국어로 |
| `RuntimeBridge.Transport.CBXCoreSelective\|block` | CBXCORE SELECTIVE (diagnostic) | — | 번역 누락 | 문구를 한국어로 |
| `RuntimeBridge.Transport.NativePlayerAck\|block` | P4O2H native + player ACK (requires Behavior Pack) | — | 번역 누락 | 문구를 한국어로 |
| `RuntimeBridge.Transport.Original\|block` | MakeCode original (bridge OFF) | — | 번역 누락 | 문구를 한국어로 |

</details>

<details><summary>도구 상자 그룹 이름 (112개)</summary>

| 그룹 | 한국어 항목 | 표시 메뉴 | 검수 결과 |
| --- | --- | --- | --- |
| ABILITY | — | Education | 명령·기능 이름으로 사용되는지 확인 |
| ACTIVATION | — | MCFunctionBlockStateLibrary | 명령·기능 이름으로 사용되는지 확인 |
| AGENT | — | Education | 명령·기능 이름으로 사용되는지 확인 |
| AGENT SELECTORS | — | Education | 한국어 그룹 이름 검토 |
| AIMASSIST | — | Command, ExecuteOne | 명령·기능 이름으로 사용되는지 확인 |
| Build | 조립 | ExecuteOne | 등록 확인 |
| Buttons | 버튼 | DialogueC, DialogueOne | 등록 확인 |
| C-shaped | C자형 | ExecuteC | 등록 확인 |
| CAMERA | — | Command, ExecuteOne | 명령·기능 이름으로 사용되는지 확인 |
| CAMERASHAKE | — | Command, ExecuteOne | 명령·기능 이름으로 사용되는지 확인 |
| CLEAR | — | Command, ExecuteOne | 명령·기능 이름으로 사용되는지 확인 |
| CLONE | — | Command, ExecuteOne | 명령·기능 이름으로 사용되는지 확인 |
| CODEBUILDER | — | Education | 명령·기능 이름으로 사용되는지 확인 |
| COMMENT | — | Command | 명령·기능 이름으로 사용되는지 확인 |
| CONTROLSCHEME | — | Command, ExecuteOne | 명령·기능 이름으로 사용되는지 확인 |
| CUSTOM | — | MCFunctionBlockStateLibrary | 명령·기능 이름으로 사용되는지 확인 |
| Combine | — | ResourceText | 한국어 그룹 이름 검토 |
| Commands | 명령 | DialogueOne | 등록 확인 |
| Common Values | 공통 값 | MCFunctionFields | 등록 확인 |
| Coordinates | 좌표 | MCFunctionFields | 등록 확인 |
| Custom | — | MCFunctionCameraPresetLibrary | 한국어 그룹 이름 검토 |
| DAMAGE | — | Command, ExecuteOne | 명령·기능 이름으로 사용되는지 확인 |
| DIALOGUE | — | Command, ExecuteOne | 명령·기능 이름으로 사용되는지 확인 |
| DIFFICULTY | — | Command, ExecuteOne | 명령·기능 이름으로 사용되는지 확인 |
| Diagnostics | 진단 | Preview, ResourceFiles | 등록 확인 |
| Direct Input | — | MCFunctionAnimationControllerLibrary, MCFunctionAnimationLibrary, MCFunctionBlockLibrary, MCFunctionEffectLibrary, MCFunctionEnchantmentLibrary, MCFunctionEntityLibrary, MCFunctionFamilyLibrary, MCFunctionFogLibrary, MCFunctionGameruleLibrary, MCFunctionItemLibrary, MCFunctionMusicLibrary, MCFunctionParticleLibrary, MCFunctionSoundLibrary | 한국어 그룹 이름 검토 |
| Dynamic | — | ResourceText | 한국어 그룹 이름 검토 |
| EFFECT | — | Command, ExecuteOne | 명령·기능 이름으로 사용되는지 확인 |
| ENCHANT | — | Command, ExecuteOne | 명령·기능 이름으로 사용되는지 확인 |
| EVENT | — | Command, ExecuteOne | 명령·기능 이름으로 사용되는지 확인 |
| EXECUTE | — | ExecuteOne | 명령·기능 이름으로 사용되는지 확인 |
| Entries | 번역 항목 | LanguageFile | 등록 확인 |
| Events | 이벤트 | DialogueC, DialogueOne | 등록 확인 |
| Execution conditions | 실행 조건 | ExecuteC | 등록 확인 |
| FILL | — | Command, ExecuteOne | 명령·기능 이름으로 사용되는지 확인 |
| FOG | — | Command, ExecuteOne | 명령·기능 이름으로 사용되는지 확인 |
| FUNCTION | — | Command, ExecuteOne | 명령·기능 이름으로 사용되는지 확인 |
| FUNCTION FILE | — | FunctionFile | 한국어 그룹 이름 검토 |
| Files | 파일 | DialogueC | 등록 확인 |
| GAMEMODE | — | Command, ExecuteOne | 명령·기능 이름으로 사용되는지 확인 |
| GAMERULE | — | Command, ExecuteOne | 명령·기능 이름으로 사용되는지 확인 |
| GAMETEST | — | Command | 명령·기능 이름으로 사용되는지 확인 |
| GIVE | — | Command, ExecuteOne | 명령·기능 이름으로 사용되는지 확인 |
| HUD | — | Command, ExecuteOne | 명령·기능 이름으로 사용되는지 확인 |
| IMMUTABLEWORLD | — | Education | 명령·기능 이름으로 사용되는지 확인 |
| INPUTPERMISSION | — | Command, ExecuteOne | 명령·기능 이름으로 사용되는지 확인 |
| Inspect | — | ResourceFiles | 한국어 그룹 이름 검토 |
| Item Components | 아이템 컴포넌트 | MCFunctionItemComponents | 등록 확인 |
| KICK | — | Command | 명령·기능 이름으로 사용되는지 확인 |
| KILL | — | Command, ExecuteOne | 명령·기능 이름으로 사용되는지 확인 |
| LANG FILE | 언어 파일 | LanguageFile | 등록 확인 |
| LIST | — | Command | 명령·기능 이름으로 사용되는지 확인 |
| LOCATE | — | Command, ExecuteOne | 명령·기능 이름으로 사용되는지 확인 |
| LOOT | — | Command, ExecuteOne | 명령·기능 이름으로 사용되는지 확인 |
| ME | — | Command, ExecuteOne | 명령·기능 이름으로 사용되는지 확인 |
| MOBEVENT | — | Command, ExecuteOne | 명령·기능 이름으로 사용되는지 확인 |
| MUSIC | — | Command, ExecuteOne | 명령·기능 이름으로 사용되는지 확인 |
| Numeric ID | — | MCFunctionEnchantmentLibrary | 한국어 그룹 이름 검토 |
| OP / DEOP | — | Command | 한국어 그룹 이름 검토 |
| ORIENTATION | — | MCFunctionBlockStateLibrary | 명령·기능 이름으로 사용되는지 확인 |
| PACKSTACK | — | Command | 명령·기능 이름으로 사용되는지 확인 |
| PARTICLE | — | Command, ExecuteOne | 명령·기능 이름으로 사용되는지 확인 |
| PERMISSION | — | Command | 명령·기능 이름으로 사용되는지 확인 |
| PLACE | — | Command, ExecuteOne | 명령·기능 이름으로 사용되는지 확인 |
| PLAYANIMATION | — | Command, ExecuteOne | 명령·기능 이름으로 사용되는지 확인 |
| Position and rotation | 위치와 회전 | ExecuteC | 등록 확인 |
| Preview | — | ResourceFiles | 한국어 그룹 이름 검토 |
| Queries | 조회 | Preview | 등록 확인 |
| RAW COMMAND | 직접 입력 명령 | Command, ExecuteOne | 등록 확인 |
| RECIPE | — | Command, ExecuteOne | 명령·기능 이름으로 사용되는지 확인 |
| RELOAD | — | Command | 명령·기능 이름으로 사용되는지 확인 |
| REMOVE | — | Education | 명령·기능 이름으로 사용되는지 확인 |
| REPLACEITEM | — | Command | 명령·기능 이름으로 사용되는지 확인 |
| RESOURCEURI | — | Education | 명령·기능 이름으로 사용되는지 확인 |
| RIDE | — | Command, ExecuteOne | 명령·기능 이름으로 사용되는지 확인 |
| RUN | — | ExecuteC | 명령·기능 이름으로 사용되는지 확인 |
| Rotation | 회전 | MCFunctionFields | 등록 확인 |
| Run | 실행 | ExecuteOne | 등록 확인 |
| SAY | — | Command, ExecuteOne | 명령·기능 이름으로 사용되는지 확인 |
| SCHEDULE | — | Command | 명령·기능 이름으로 사용되는지 확인 |
| SCOREBOARD | — | Command, ExecuteOne | 명령·기능 이름으로 사용되는지 확인 |
| SCRIPT | — | Command | 명령·기능 이름으로 사용되는지 확인 |
| SCRIPTEVENT | — | Command, ExecuteOne | 명령·기능 이름으로 사용되는지 확인 |
| SETBLOCK | — | Command, ExecuteOne | 명령·기능 이름으로 사용되는지 확인 |
| SETMAXPLAYERS | — | Command | 명령·기능 이름으로 사용되는지 확인 |
| SETWORLDSPAWN | — | Command, ExecuteOne | 명령·기능 이름으로 사용되는지 확인 |
| SOUND | — | Command, ExecuteOne | 명령·기능 이름으로 사용되는지 확인 |
| SPAWNPOINT | — | Command, ExecuteOne | 명령·기능 이름으로 사용되는지 확인 |
| SPREADPLAYERS | — | Command, ExecuteOne | 명령·기능 이름으로 사용되는지 확인 |
| STRUCTURE | — | Command, ExecuteOne, MCFunctionBlockStateLibrary | 명령·기능 이름으로 사용되는지 확인 |
| SUMMON | — | Command, ExecuteOne | 명령·기능 이름으로 사용되는지 확인 |
| Scenes | 장면 | DialogueC, DialogueOne | 등록 확인 |
| Selector Conditions | 선택자 조건 | MCFunctionFields | 등록 확인 |
| Selector Targets | 선택자 대상 | MCFunctionFields | 등록 확인 |
| Single-block clauses | 원블록 연결용 | ExecuteC | 등록 확인 |
| TAG | — | Command, ExecuteOne | 명령·기능 이름으로 사용되는지 확인 |
| TAKEPICTURE | — | Education | 명령·기능 이름으로 사용되는지 확인 |
| TELEPORT | — | Command, ExecuteOne | 명령·기능 이름으로 사용되는지 확인 |
| TELL | — | Command, ExecuteOne | 명령·기능 이름으로 사용되는지 확인 |
| TELLRAW | — | Command | 명령·기능 이름으로 사용되는지 확인 |
| TESTFOR | — | Command | 명령·기능 이름으로 사용되는지 확인 |
| TICK.JSON | — | FunctionFile | 한국어 그룹 이름 검토 |
| TICKINGAREA | — | Command | 명령·기능 이름으로 사용되는지 확인 |
| TIME | — | Command, ExecuteOne | 명령·기능 이름으로 사용되는지 확인 |
| TITLE | — | Command | 명령·기능 이름으로 사용되는지 확인 |
| TITLERAW | — | Command | 명령·기능 이름으로 사용되는지 확인 |
| Text | — | ResourceText | 한국어 그룹 이름 검토 |
| Translate | — | ResourceText | 한국어 그룹 이름 검토 |
| WEATHER | — | Command, ExecuteOne | 명령·기능 이름으로 사용되는지 확인 |
| WORLDBUILDER | — | Education | 명령·기능 이름으로 사용되는지 확인 |
| WSSERVER | — | Command | 명령·기능 이름으로 사용되는지 확인 |
| XP | — | Command, ExecuteOne | 명령·기능 이름으로 사용되는지 확인 |

</details>
