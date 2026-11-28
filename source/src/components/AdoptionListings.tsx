import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight, ImageOff } from 'lucide-react';

const officialListings = 'https://www.animal.go.kr/front/awtis/protection/protectionList.do?menuNo=1000000060';
const isGitHubPages = import.meta.env.BASE_URL === '/TogetherWithDog/';
const regions = ['서울', '부산', '대구', '인천', '광주', '대전', '울산', '세종', '경기', '강원', '충북', '충남', '전북', '전남', '경북', '경남', '제주'];

interface DogNotice {
  id: string;
  notice_no?: string;
  found_at?: string;
  features?: string;
  shelter_phone?: string;
  breed: string;
  sex: string;
  age: string;
  image_url: string | null;
  shelter_name: string;
  process_state: string;
  notice_end: string | null;
}

function NoticeCard({ dog }: { dog: DogNotice }) {
  const [imageFailed, setImageFailed] = useState(false);
  const [tilted, setTilted] = useState(false);
  const photo = dog.image_url?.replace(/^http:\/\//i, 'https://');
  return <li id={'notice-' + dog.id} className={`notice-card${tilted ? " is-tilted" : ""}`} onAnimationEnd={() => setTilted(false)}>
    <a onClick={() => setTilted(true)} href={'https://www.animal.go.kr/front/awtis/public/publicDtl.do?menuNo=1000000055&desertionNo=' + encodeURIComponent(dog.id)} target="_blank" rel="noopener noreferrer" aria-label={dog.breed + ' 공식 상세 공고 새 탭에서 보기'}>
      <div className="notice-photo">
        {photo?.startsWith('https://') && !imageFailed
          ? <img src={photo} alt={dog.breed + ' 보호견 공고 사진'} loading="lazy" onError={() => setImageFailed(true)} />
          : <span><ImageOff size={22} aria-hidden="true" />공고 사진을 불러올 수 없어요</span>}
      </div>
      <div className="notice-copy">
        <span className="project-tag">{dog.process_state}</span>
        <h3>{dog.breed || '보호견'}</h3>
        <p>{[dog.sex === 'M' ? '수컷' : dog.sex === 'F' ? '암컷' : '', dog.age].filter(Boolean).join(' · ')}</p>
        <p>{dog.shelter_name}{dog.shelter_phone && ' · ' + dog.shelter_phone}</p>
        {dog.notice_no && <p className="text-sm">공고번호 {dog.notice_no}</p>}
        {dog.found_at && <p className="text-sm">발견 장소 {dog.found_at}</p>}
        {dog.features && <p className="text-sm">특징 {dog.features}</p>}
        {dog.notice_end && <p className="text-sm">공고 종료일 {dog.notice_end}</p>}
      </div>
    </a>
  </li>;
}

export default function AdoptionListings({ guide }: { guide: ReactNode }) {
  const [selection, setSelection] = useState('');
  const [query, setQuery] = useState({ region: '', request: 0 });
  const [dogs, setDogs] = useState<DogNotice[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [snapshotAt, setSnapshotAt] = useState<number>();
  const saved = useRef(new Map<string, { at: number; dogs: DogNotice[] }>());
  const rail = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 26000);
    let mounted = true;
    const params = new URLSearchParams();
    if (query.region) params.set('region', query.region);
    const endpoint = isGitHubPages ? import.meta.env.BASE_URL + 'adoption-official.json' : '/api/adoption-notices?' + params;
    fetch(endpoint, {
      signal: controller.signal, headers: { Accept: 'application/json' },
    }).then(async (response) => {
      if (!response.ok) throw new Error('Service unavailable');
      const body = await response.json();
      const result = isGitHubPages ? { ok: true, data: body[query.region] } : body;
      if (!result.ok || !Array.isArray(result.data)) throw new Error('Unexpected data');
      if (!mounted) return;
      const today = new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 10);
      const notices = (result.data as DogNotice[]).filter((dog) => dog.notice_end && dog.notice_end >= today);
      saved.current.set(query.region, { at: Date.now(), dogs: notices });
      setDogs(notices);
      setSnapshotAt(undefined);
    }).catch(() => {
      if (mounted) setFailed(true);
    }).finally(() => window.clearTimeout(timeout));

    const recent = saved.current.get(query.region);
    if (recent && Date.now() - recent.at < 86400000 && recent.dogs.length) {
      const today = new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 10);
      setDogs(recent.dogs.filter((dog) => dog.notice_end && dog.notice_end >= today));
      setSnapshotAt(recent.at);
    }
    return () => {
      mounted = false;
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [query]);

  function lookup(region: string) {
    setDogs(null);
    setSnapshotAt(undefined);
    setFailed(false);
    setQuery((previous) => ({ region, request: previous.request + 1 }));
  }

  function move(direction: number) {
    const list = rail.current;
    if (!list) return;
    list.scrollBy({ left: direction * list.clientWidth * 0.82, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }

  return <>
    <section id="adoption-listings" className="adoption-section" aria-labelledby="notices-title">
      <div className="notice-header">
        <div>
          <h2 id="notices-title">{query.region ? query.region + '에서 보호 중인 강아지' : '오늘 만나는 입양 공고'}</h2>
          <p>공고 기간이 남은 보호견을 살펴보세요. 입양 가능 여부는 보호센터에 확인해 주세요.</p>
        </div>
        <form className="notice-region" onSubmit={(event) => {
          event.preventDefault();
          lookup(selection);
        }}>
          <label htmlFor="adoption-region">지역별 찾기</label>
          <div className="region-field">
            <select className="project-control" id="adoption-region" value={selection} onChange={(event) => setSelection(event.target.value)}>
              <option value="">전국</option>
              {regions.map((region) => <option key={region}>{region}</option>)}
            </select>
            <button className="project-action">조회</button>
          </div>
        </form>
      </div>
      {isGitHubPages && <p className="text-sm">배포 시점에 저장한 공식 공고입니다. 최신 공고는 <a className="underline" href="https://www.animal.go.kr/front/awtis/public/publicList.do?menuNo=1000000055" target="_blank" rel="noreferrer">국가동물보호정보시스템</a>에서 확인하세요.</p>}
      {!!dogs?.length && <div className="notice-controls">
          <button type="button" aria-label="이전 보호견 보기" onClick={() => move(-1)}><ChevronLeft size={22} /></button>
          <button type="button" aria-label="다음 보호견 보기" onClick={() => move(1)}><ChevronRight size={22} /></button>
        </div>}
      {snapshotAt && <p className="notice-status text-sm" role="status">
        {new Date(snapshotAt).toLocaleString('ko-KR', { timeZone: 'Asia/Seoul', dateStyle: 'medium', timeStyle: 'short' })} 확인한 공고
        {failed ? ' · 최신 조회에 실패했어요. ' : ' · 최신 공고를 확인 중이에요.'}
        {failed && <button type="button" className="underline" onClick={() => lookup(query.region)}>다시 조회</button>}
      </p>}
      {failed && !snapshotAt ? <div className="project-card notice-status" role="status">
        <p>공고를 불러오지 못했어요. 다시 조회하거나 원본 사이트에서 확인해 주세요.</p>
        <div className="flex flex-wrap gap-2 mt-3">
          <button className="project-action" onClick={() => lookup(query.region)}>다시 조회</button>
          <a className="project-action" href={officialListings} target="_blank" rel="noreferrer">공식 입양대상 동물 보기</a>
        </div>
      </div> : dogs === null ? <p className="project-card notice-status" role="status">보호견 공고를 불러오는 중이에요.</p> :
        dogs.length ? <ul key={query.request} className="notice-rail" aria-label="보호견 공고" tabIndex={0} ref={rail}>
          {dogs.map((dog) => <NoticeCard dog={dog} key={dog.id} />)}
        </ul> : <p className="project-card notice-status" role="status">이 지역에 공고 기간이 남은 보호견이 없어요. 다른 지역을 선택해 보세요.</p>}
      <p className="text-sm"><a className="underline" href={officialListings} target="_blank" rel="noreferrer">공고 출처 · 국가동물보호정보시스템</a></p>
    </section>
    <section className="adoption-links" aria-label="입양 준비 가이드 및 보호센터 문의">
      {guide}
      <article id="shelter-contact" className="project-card">
        <h3>보호센터에 문의하기</h3>
        <p>관심 있는 보호견의 공고번호를 적어두고 공고 상세의 연락처로 문의하세요. 센터마다 절차가 달라요.</p>
        <ul className="adoption-contact-questions">
          <li>지금 입양 신청이 가능한가요?</li>
          <li>건강 기록과 평소 생활 습관을 알려주실 수 있나요?</li>
          <li>가족이나 기존 반려동물과 만남을 진행할 수 있나요?</li>
          <li>방문 예약, 신청 서류, 교육은 어떻게 진행되나요?</li>
          <li>인계 날짜와 입양 후 문의 방법은 어떻게 되나요?</li>
        </ul>
        <a className="project-action" href={officialListings} target="_blank" rel="noreferrer">공식 목록에서 보호센터 확인</a>
      </article>
    </section>
  </>;
}
