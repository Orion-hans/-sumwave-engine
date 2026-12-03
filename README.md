# 숨웨이브 엔진

사운드오아시스 공간 사운드 자동 재생. 자리(공용공간, 리프레시룸, 릴렉스룸, 로비)를 고르면 시각, 날씨, 절기, 붐빔을 읽고 규칙대로 소리를 조립해 끝없이 틂.

열기: https://orion-hans.github.io/-sumwave-engine/

## 재료

소리 재료는 이 저장소에 없음. 기기 안 폴더에서 고르고, "고른 재료를 이 기기에 저장"을 누르면 다음부터 저절로 읽음.

```
재료/
  자연/물, 비, 바람, 눈바람, 모닥불, 바다, 숲새, 물속, 풀벌레
  신호/새, 개구리, 낙엽, 심장 ...
  숨웨이브/드론, 스웰, 패드
  멜로디/피아노_음판.wav, 하프_음판.wav, 가야금_음판.wav, 거문고_음판.wav, 양금_음판.wav, 핸드팬_음판.wav, 생황_구절판.wav
  편종/
  로비/아침, 점심, 오후, 저녁
  크기.json
```

## 현장 컴퓨터(키오스크)

크롬을 이렇게 띄우면 누르지 않아도 소리가 남.

```
chrome --kiosk --autoplay-policy=no-user-gesture-required "https://orion-hans.github.io/-sumwave-engine/?space=refresh&autostart=1"
```

## 다른 프로그램과 잇기

- 주소 뒤 값: `space`, `weather`, `crowd`, `strength`, `autostart=1`, `admin=1`
- 같은 창: `Sumwave.set({...})`, `Sumwave.get()`, `Sumwave.on(fn)`
- iframe: `postMessage({sumwave:{...}}, '*')`, 바뀔 때마다 부모 창에 `{sumwaveStatus}`
- 같은 컴퓨터 다른 탭: `BroadcastChannel('sumwave')` 에 `{set:{...}}`

## 고치기

`src/` 의 파일을 고치고 `python3 build.py` 를 돌리면 `dist/` 에 앱이 나옴. 그것을 저장소 맨 위에 올림.
