# 함께하개 · Together with Dog

[GitHub Pages에서 열기](https://syunseo12.github.io/TogetherWithDog/)

Pages는 main 브랜치의 루트에서 배포합니다. React 소스는 source/에 있습니다.

```sh
cd source
npm ci
npm run typecheck
npm run build -- --base=/TogetherWithDog/
```

source/dist/의 내용을 저장소 루트에 반영합니다. GitHub Pages는 source/public/adoption-official.json에 저장한 국가동물보호정보시스템 조회 결과를 표시하며, 브라우저에서 종료일이 지난 공고를 제외합니다. 공고 카드는 공식 상세 페이지로 연결됩니다. 실시간 조회 코드는 source/worker/index.js에 있습니다.
