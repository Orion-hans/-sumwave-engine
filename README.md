# 숨웨이브 엔진

사운드오아시스 공간 사운드 자동 재생. 자리를 고르면 시각, 날씨, 절기, 붐빔을 읽고 규칙대로 소리를 조립해 끝없이 틂.

열기: https://orion-hans.github.io/-sumwave-engine/

자리: 로비, 라운지, 공용공간, 리프레시룸, 웰니스룸, 룸(쉼, 집중, 잠)

## 화면

- 달을 누르면 틀고 멈춤. 달을 끌면 왼쪽은 자연, 오른쪽은 음악, 위는 넓게, 아래는 깊게
- 화면을 건드리면 지금 음계의 한 음
- 하늘 색은 부산의 해 높이, 비와 눈은 날씨 예보, 떠오르는 빛은 방금 난 음

## 현장 컴퓨터(키오스크)

크롬을 이렇게 띄우면 누르지 않아도 소리가 나고, 재료 786 MB 를 그 컴퓨터에 저절로 저장함. 저장이 끝나면 인터넷이 없어도 돎.

```
chrome --kiosk --autoplay-policy=no-user-gesture-required "https://orion-hans.github.io/-sumwave-engine/?space=lobby&autostart=1&id=lobby1#k=열쇠"
```

## 멀리서 고치기

`현장.json` 에 기기 이름(주소 뒤 id)으로 적으면 5분 안에 반영. `space`, `mode`, `power`, `always`, `weather`, `crowd`, `hours`, `off`(쉬는 날), `volume`(dB), `layers`

## 사람 수 센서

- `Sumwave.set({people:12})` 를 부르거나, 주소 뒤 `sensor=주소` 에 `{"people":12}` 를 주는 곳을 적음
- 로비, 라운지, 공용공간은 붐빔이 저절로 정해지고, 방은 사람이 없으면 작아졌다가 들어오면 돌아옴

## 다른 프로그램과 잇기

- 주소 뒤 값: `space`, `mode`(rest, focus, sleep), `weather`, `crowd`, `strength`, `autostart=1`, `always=1`, `id`, `sensor`
- 같은 창: `Sumwave.set({...})`, `Sumwave.get()`, `Sumwave.on(fn)`
- iframe: `postMessage({sumwave:{...}}, '*')`, 바뀔 때마다 부모 창에 `{sumwaveStatus}`
- 같은 컴퓨터 다른 탭: `BroadcastChannel('sumwave')` 에 `{set:{...}}`

## 재료

`재료/` 폴더와 `manifest.json`. 자연 녹음은 이름에 든 말(여름, 눈, 꽃, 새, 밤, 맑은, 거친, 소나기)로 절기, 시간, 날씨, 자리에 맞는 때를 가림. 규칙은 `src/fit.js`.

재료는 잠가 둠(AES-GCM). 열쇠가 든 주소(`#k=`)로 한 번 열면 그 기기가 기억함. 열쇠는 이 저장소에 없음. 새 재료는 `python3 src/lockit.py 원본폴더 재료 열쇠파일`. 소리와 녹음은 사운드오아시스의 것이고 다시 쓰거나 나눠 줄 수 없음.

## 고치기

`src/` 의 파일을 고치고 `python3 build.py` 를 돌리면 `dist/` 에 앱이 나옴. 그것을 저장소 맨 위에 올림.

날씨 자료: MET Norway (CC BY 4.0)
