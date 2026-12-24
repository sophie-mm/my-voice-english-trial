// 自分の声で英単語 試作 ver20
// 更新の仕組み：
// - 画面（HTML）は、つながっているときは必ず新しいものを取りに行く
//   （network-first）。古い画面をキャッシュから出すことはしない。
// - 音声・アイコンはキャッシュから出す（cache-first）。
// - 新しい版が入ったら、古いキャッシュを全部消してすぐ引き継ぐ。
// 録音した声は IndexedDB にあり、このファイルは一切触れない。

const CACHE_NAME = "my-voice-english-trial-v20";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png",
  "./audio/a001-hi.mp3",
  "./audio/a002-mao.mp3",
  "./audio/a003-hi-mao.mp3",
  "./audio/a004-im.mp3",
  "./audio/a005-felipe.mp3",
  "./audio/a006-im-felipe.mp3",
  "./audio/a007-sorry.mp3",
  "./audio/a008-not.mp3",
  "./audio/a009-sorry-im-not-mao.mp3",
  "./audio/a010-i.mp3",
  "./audio/a011-am.mp3",
  "./audio/a012-i-am-mao.mp3",
  "./audio/a013-oh.mp3",
  "./audio/a014-you.mp3",
  "./audio/a015-are.mp3",
  "./audio/a016-oh-you-are-mao.mp3",
  "./audio/a017-from.mp3",
  "./audio/a018-australia.mp3",
  "./audio/a019-are-you-from-australia.mp3",
  "./audio/a020-no.mp3",
  "./audio/a021-no-im-not.mp3",
  "./audio/a022-where.mp3",
  "./audio/a023-where-are-you-from.mp3",
  "./audio/a024-brazil.mp3",
  "./audio/a025-im-from-brazil.mp3",
  "./audio/a026-thirteen.mp3",
  "./audio/a027-years.mp3",
  "./audio/a028-old.mp3",
  "./audio/a029-im-thirteen-years-old.mp3",
  "./audio/a030-thirty.mp3",
  "./audio/a031-im-thirty-years-old.mp3",
  "./audio/a032-a.mp3",
  "./audio/a033-student.mp3",
  "./audio/a034-i-am-a-student.mp3",
  "./audio/a035-teacher.mp3",
  "./audio/a036-i-am-a-teacher.mp3",
  "./audio/a037-fine.mp3",
  "./audio/a038-im-fine.mp3",
  "./audio/a039-kind.mp3",
  "./audio/a040-im-kind.mp3",
  "./audio/a041-fifteen.mp3",
  "./audio/a042-im-fifteen-years-old.mp3",
  "./audio/a043-seventeen.mp3",
  "./audio/a044-im-seventeen-years-old.mp3",
  "./audio/a045-junior.mp3",
  "./audio/a046-high.mp3",
  "./audio/a047-school.mp3",
  "./audio/a048-im-a-junior-high-school-student.mp3",
  "./audio/a049-im-a-high-school-student.mp3",
  "./audio/a050-shy.mp3",
  "./audio/a051-im-shy.mp3",
  "./audio/a052-brilliant.mp3",
  "./audio/a053-im-brilliant.mp3",
  "./audio/a054-forty.mp3",
  "./audio/a055-im-forty-years-old.mp3",
  "./audio/a056-forty-one.mp3",
  "./audio/a057-im-forty-one-years-old.mp3",
  "./audio/a058-florist.mp3",
  "./audio/a059-im-a-florist.mp3",
  "./audio/a060-firefighter.mp3",
  "./audio/a061-im-a-firefighter.mp3",
  "./audio/a062-friendly.mp3",
  "./audio/a063-im-friendly.mp3",
  "./audio/a064-serious.mp3",
  "./audio/a065-im-serious.mp3",
  "./audio/a066-jun.mp3",
  "./audio/a067-hi-im-jun.mp3",
  "./audio/a068-oh-you-are-jun.mp3",
  "./audio/a069-emi.mp3",
  "./audio/a070-im-emi.mp3",
  "./audio/a071-oh-you-are-emi.mp3",
  "./audio/a072-goodbye.mp3",
  "./audio/a073-oda.mp3",
  "./audio/a074-nobunaga.mp3",
  "./audio/a075-im-oda-nobunaga.mp3",
  "./audio/a076-thomas.mp3",
  "./audio/a077-edison.mp3",
  "./audio/a078-hi-im-thomas-edison.mp3",
  "./audio/a079-japan.mp3",
  "./audio/a080-are-you-from-japan.mp3",
  "./audio/a081-yes.mp3",
  "./audio/a082-yes-i-am.mp3",
  "./audio/a083-the.mp3",
  "./audio/a084-u-s.mp3",
  "./audio/a085-im-from-the-u-s.mp3",
  "./audio/a086-hi-im-mao.mp3",
  "./audio/a087-nice.mp3",
  "./audio/a088-to.mp3",
  "./audio/a089-meet.mp3",
  "./audio/a090-nice-to-meet-you.mp3",
  "./audio/a091-daniel.mp3",
  "./audio/a092-im-daniel.mp3",
  "./audio/a093-too.mp3",
  "./audio/a094-nice-to-meet-you-too.mp3",
  "./audio/a095-in.mp3",
  "./audio/a096-1-b.mp3",
  "./audio/a097-im-in-1-b.mp3",
  "./audio/a098-me.mp3",
  "./audio/a099-me-too.mp3",
  "./audio/a100-new.mp3",
  "./audio/a101-york.mp3",
  "./audio/a102-im-from-new-york.mp3",
  "./audio/a103-saitama.mp3",
  "./audio/a104-city.mp3",
  "./audio/a105-im-from-saitama-city.mp3",
  "./audio/a106-youre.mp3",
  "./audio/a107-this.mp3",
  "./audio/a108-oh-youre-not-from-this-city.mp3",
  "./audio/a109-just.mp3",
  "./audio/a110-like.mp3",
  "./audio/a111-youre-just-like-me.mp3",
  "./audio/a112-are-you-a-new-student.mp3",
  "./audio/a113-emily.mp3",
  "./audio/a114-im-emily.mp3",
  "./audio/a115-ken.mp3",
  "./audio/a116-im-ken.mp3",
  "./audio/a117-my.mp3",
  "./audio/a118-class.mp3",
  "./audio/a119-you-are-in-my-class.mp3",
  "./audio/a120-really.mp3",
  "./audio/a121-oh-really.mp3",
  "./audio/a122-great.mp3",
  "./audio/a123-want.mp3",
  "./audio/a124-go.mp3",
  "./audio/a125-gym.mp3",
  "./audio/a126-i-want-to-go-to-the-gym.mp3",
  "./audio/a127-see.mp3",
  "./audio/a128-i-see.mp3",
  "./audio/a129-lets.mp3",
  "./audio/a130-together.mp3",
  "./audio/a131-lets-go-together.mp3",
  "./audio/a132-thanks.mp3",
  "./audio/a133-problem.mp3",
  "./audio/a134-no-problem.mp3",
  "./audio/a135-im-from-australia.mp3",
  "./audio/a136-u-k.mp3",
  "./audio/a137-im-from-the-u-k.mp3",
  "./audio/a138-canada.mp3",
  "./audio/a139-im-from-canada.mp3",
  "./audio/a140-active.mp3",
  "./audio/a141-im-active.mp3",
  "./audio/a142-funny.mp3",
  "./audio/a143-im-funny.mp3",
  "./audio/a144-quiet.mp3",
  "./audio/a145-im-quiet.mp3",
  "./audio/a146-good.mp3",
  "./audio/a147-at.mp3",
  "./audio/a148-math.mp3",
  "./audio/a149-im-good-at-math.mp3",
  "./audio/a150-p-e.mp3",
  "./audio/a151-im-good-at-p-e.mp3",
  "./audio/a152-music.mp3",
  "./audio/a153-im-good-at-music.mp3",
  "./audio/a154-fan.mp3",
  "./audio/a155-of.mp3",
  "./audio/a156-soccer.mp3",
  "./audio/a157-im-a-fan-of-soccer.mp3",
  "./audio/a158-basketball.mp3",
  "./audio/a159-im-a-fan-of-basketball.mp3",
  "./audio/a160-baseball.mp3",
  "./audio/a161-im-a-fan-of-baseball.mp3",
  "./audio/a162-polite.mp3",
  "./audio/a163-im-polite.mp3",
  "./audio/a164-cheerful.mp3",
  "./audio/a165-im-cheerful.mp3",
  "./audio/a166-honest.mp3",
  "./audio/a167-im-honest.mp3",
  "./audio/a168-brave.mp3",
  "./audio/a169-im-brave.mp3",
  "./audio/a170-careful.mp3",
  "./audio/a171-im-careful.mp3",
  "./audio/a172-japanese.mp3",
  "./audio/a173-im-good-at-japanese.mp3",
  "./audio/a174-science.mp3",
  "./audio/a175-im-good-at-science.mp3",
  "./audio/a176-social.mp3",
  "./audio/a177-studies.mp3",
  "./audio/a178-im-good-at-social-studies.mp3",
  "./audio/a179-movies.mp3",
  "./audio/a180-im-a-fan-of-movies.mp3",
  "./audio/a181-video.mp3",
  "./audio/a182-games.mp3",
  "./audio/a183-im-a-fan-of-video-games.mp3",
  "./audio/a184-j-pop.mp3",
  "./audio/a185-im-a-fan-of-j-pop-music.mp3",
  "./audio/a186-sawawa.mp3",
  "./audio/a187-are-you-sawawa.mp3",
  "./audio/a188-im-sawawa.mp3",
  "./audio/a189-im-not-sawawa.mp3",
  "./audio/a190-saki.mp3",
  "./audio/a191-i-am-saki.mp3",
  "./audio/a192-you-are-jun.mp3",
  "./audio/a193-i-am-not-saki.mp3",
  "./audio/a194-you-are-not-jun.mp3",
  "./audio/a195-are-you-jun.mp3",
  "./audio/a196-no-i-am-not.mp3",
  "./audio/a197-osaka.mp3",
  "./audio/a198-are-you-from-osaka.mp3",
  "./audio/a199-im-from-osaka.mp3",
  "./audio/a200-have.mp3",
  "./audio/a201-dog.mp3",
  "./audio/a202-home.mp3",
  "./audio/a203-i-have-a-dog-at-home.mp3",
  "./audio/a204-oh-nice.mp3",
  "./audio/a205-five.mp3",
  "./audio/a206-frogs.mp3",
  "./audio/a207-i-have-five-frogs.mp3",
  "./audio/a208-dont.mp3",
  "./audio/a209-i-dont-like-frogs.mp3",
  "./audio/a210-do.mp3",
  "./audio/a211-walk.mp3",
  "./audio/a212-your.mp3",
  "./audio/a213-every.mp3",
  "./audio/a214-day.mp3",
  "./audio/a215-do-you-walk-your-dog-every-day.mp3",
  "./audio/a216-no-i-dont.mp3",
  "./audio/a217-when.mp3",
  "./audio/a218-when-do-you-walk-your-dog.mp3",
  "./audio/a219-on.mp3",
  "./audio/a220-weekends.mp3",
  "./audio/a221-on-weekends.mp3",
  "./audio/a222-play.mp3",
  "./audio/a223-do-you-play-baseball.mp3",
  "./audio/a224-yes-i-do.mp3",
  "./audio/a225-when-do-you-play-baseball.mp3",
  "./audio/a226-after.mp3",
  "./audio/a227-after-school.mp3",
  "./audio/a228-i-have-a-dog.mp3",
  "./audio/a229-i-dont-have-a-dog.mp3",
  "./audio/a230-grow.mp3",
  "./audio/a231-flowers.mp3",
  "./audio/a232-i-grow-flowers.mp3",
  "./audio/a233-i-dont-grow-flowers.mp3",
  "./audio/a234-ride.mp3",
  "./audio/a235-bicycle.mp3",
  "./audio/a236-i-ride-a-bicycle.mp3",
  "./audio/a237-i-dont-ride-a-bicycle.mp3",
  "./audio/a238-often.mp3",
  "./audio/a239-tennis.mp3",
  "./audio/a240-i-often-play-tennis.mp3",
  "./audio/a241-i-dont-play-tennis.mp3",
  "./audio/a242-i-walk-every-day.mp3",
  "./audio/a243-i-dont-walk-every-day.mp3",
  "./audio/a244-watch.mp3",
  "./audio/a245-i-watch-movies-at-home.mp3",
  "./audio/a246-read.mp3",
  "./audio/a247-books.mp3",
  "./audio/a248-lot.mp3",
  "./audio/a249-i-read-books-a-lot.mp3",
  "./audio/a250-i-dont-read-books-at-home.mp3",
  "./audio/a251-cook.mp3",
  "./audio/a252-dinner.mp3",
  "./audio/a253-weekend.mp3",
  "./audio/a254-i-cook-dinner-every-weekend.mp3",
  "./audio/a255-i-dont-cook.mp3",
  "./audio/a256-make.mp3",
  "./audio/a257-cakes.mp3",
  "./audio/a258-month.mp3",
  "./audio/a259-i-make-cakes-every-month.mp3",
  "./audio/a260-i-dont-make-cakes.mp3",
  "./audio/a261-clean.mp3",
  "./audio/a262-room.mp3",
  "./audio/a263-i-clean-my-room.mp3",
  "./audio/a264-his.mp3",
  "./audio/a265-i-dont-clean-his-room.mp3",
  "./audio/a266-tv.mp3",
  "./audio/a267-i-watch-tv-every-day.mp3",
  "./audio/a268-i-dont-watch-tv.mp3",
  "./audio/a269-study.mp3",
  "./audio/a270-i-study-math-every-day.mp3",
  "./audio/a271-i-dont-study-math.mp3",
  "./audio/a272-very.mp3",
  "./audio/a273-much.mp3",
  "./audio/a274-i-like-books-very-much.mp3",
  "./audio/a275-draw.mp3",
  "./audio/a276-pictures.mp3",
  "./audio/a277-i-draw-pictures-every-day.mp3",
  "./audio/a278-every-day.mp3",
  "./audio/a279-i-dont-draw-pictures.mp3",
  "./audio/a280-look.mp3",
  "./audio/a281-notebooks.mp3",
  "./audio/a282-look-at-my-notebooks.mp3",
  "./audio/a283-wow.mp3",
  "./audio/a284-flip.mp3",
  "./audio/a285-wow-flip-books.mp3",
  "./audio/a286-artist.mp3",
  "./audio/a287-youre-a-great-artist.mp3",
  "./audio/a288-thank.mp3",
  "./audio/a289-oh-thank-you.mp3",
  "./audio/a290-i-like-your-flip-books.mp3",
  "./audio/a291-ma.mp3",
  "./audio/a292-do-you-draw-pictures-every-day-ma.mp3",
  "./audio/a293-do-you-draw-pictures-daniel.mp3",
  "./audio/a294-anya.mp3",
  "./audio/a295-question.mp3",
  "./audio/a296-for.mp3",
  "./audio/a297-anya-i-have-a-question-for-you.mp3",
  "./audio/a298-sure.mp3",
  "./audio/a299-do-you-like-baseball.mp3",
  "./audio/a300-badminton.mp3",
  "./audio/a301-i-like-badminton-too.mp3",
  "./audio/a302-when-do-you-play-badminton.mp3",
  "./audio/a303-during.mp3",
  "./audio/a304-lunch.mp3",
  "./audio/a305-break.mp3",
  "./audio/a306-during-lunch-break.mp3",
  "./audio/a307-tomorrow.mp3",
  "./audio/a308-lets-play-together-tomorrow.mp3",
  "./audio/a309-yes-lets.mp3",
  "./audio/a310-any.mp3",
  "./audio/a311-pencils.mp3",
  "./audio/a312-picture.mp3",
  "./audio/a313-do-you-see-any-pencils-in-this-picture.mp3",
  "./audio/a314-how.mp3",
  "./audio/a315-many.mp3",
  "./audio/a316-how-many-pencils-do-you-see.mp3",
  "./audio/a317-two.mp3",
  "./audio/a318-i-see-two-pencils.mp3",
  "./audio/a319-do-you-see-any-flowers-in-this-picture.mp3",
  "./audio/a320-balls.mp3",
  "./audio/a321-do-you-see-any-balls-in-this-picture.mp3",
  "./audio/a322-how-many-balls-do-you-see.mp3",
  "./audio/a323-three.mp3",
  "./audio/a324-i-see-three-balls.mp3",
  "./audio/a325-do-you-see-any-books-in-this-picture.mp3",
  "./audio/a326-how-many-books-do-you-see.mp3",
  "./audio/a327-one.mp3",
  "./audio/a328-book.mp3",
  "./audio/a329-i-see-one-book.mp3",
  "./audio/a330-do-you-see-any-notebooks-in-this-picture.mp3",
  "./audio/a331-how-many-notebooks-do-you-see.mp3",
  "./audio/a332-notebook.mp3",
  "./audio/a333-i-see-one-notebook.mp3",
  "./audio/a334-girls.mp3",
  "./audio/a335-do-you-see-any-girls-in-this-picture.mp3",
  "./audio/a336-how-many-girls-do-you-see.mp3",
  "./audio/a337-four.mp3",
  "./audio/a338-i-see-four-girls.mp3",
  "./audio/a339-rackets.mp3",
  "./audio/a340-how-many-rackets-do-you-see.mp3",
  "./audio/a341-racket.mp3",
  "./audio/a342-i-see-one-racket.mp3",
  "./audio/a343-chairs.mp3",
  "./audio/a344-how-many-chairs-do-you-see.mp3",
  "./audio/a345-nine.mp3",
  "./audio/a346-i-see-nine-chairs.mp3"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      // ブラウザ側の古い保存（HTTPキャッシュ）を持ち込まないよう、
      // 最初の保存も必ず取り直してから入れる。
      .then((cache) => Promise.all(ASSETS.map((asset) =>
        fetch(asset, {cache: "reload"}).then((response) => {
          if (response && response.ok) return cache.put(asset, response);
          return undefined;
        })
      )))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

function isPageRequest(request, url) {
  return request.mode === "navigate" ||
    request.destination === "document" ||
    url.pathname.endsWith("/") ||
    url.pathname.endsWith(".html") ||
    url.pathname.endsWith(".webmanifest");
}

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  if (isPageRequest(event.request, url)) {
    // 画面は network-first：つながっていれば必ず新しい版を出す。
    // ブラウザ側の古い保存も使わない（no-store）。
    // つながっていないときだけ、保存してある画面を出す。
    event.respondWith(
      fetch(event.request.url, {cache: "no-store", credentials: "same-origin"})
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            const isManifest = url.pathname.endsWith(".webmanifest");
            caches.open(CACHE_NAME).then((cache) => {
              // オフライン用に保存し直す。manifestで画面を上書きしない。
              cache.put(isManifest ? "./manifest.webmanifest" : "./index.html", copy);
            });
          }
          return response;
        })
        .catch(() => caches.match(event.request, {ignoreSearch: true})
          .then((cached) => cached || caches.match("./index.html", {ignoreSearch: true})))
    );
    return;
  }

  // 音声・アイコンなどは cache-first（変わらないものなので速く出す）。
  event.respondWith(
    caches.match(event.request, {ignoreSearch: true}).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      });
    })
  );
});
