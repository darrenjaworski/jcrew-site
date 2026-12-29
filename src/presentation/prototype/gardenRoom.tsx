import { CSSProperties, useState } from "react";
import "./gardenRoom.css";
import headshot from "../imgs/bio-image-2.jpg";
import profile from "../imgs/bio-image.jpg";
import carousel from "../imgs/media/carousel.jpg";
import masterclass from "../imgs/media/masterclass.jpg";
import backstage from "../imgs/media/backstage.jpg";
import phil from "../imgs/media/phil.jpg";
import yes from "../imgs/media/yes-musical.jpg";
import oklahoma from "../imgs/hero/oklahoma-interactive.jpg";
import press from "../imgs/media/oklahoman.jpg";

const RESUME =
  "https://docs.google.com/document/d/1oQkMS850YCeL3G1cNVuByMch7PQu5ajZ1Ks-hf4EU_w/edit?usp=drive_link";
const HEADSHOT =
  "https://drive.google.com/file/d/1UVRAucV2XZGoibcKIZOf0q8k1Pu37PtK/view?usp=drive_link";
const LESSONS = "mailto:julianne.e.reynolds@gmail.com?subject=Voice%20lessons";

const shows = [
  { name: "Carousel", img: carousel, focus: "50% 20%", role: "Julie Jordan", line: "Lyric Theatre of Oklahoma, 2022", credit: "Miki Galloway" },
  { name: "Master Class", img: masterclass, focus: "50% 30%", role: "Sharon Graham", line: "Lyric Theatre of Oklahoma, 2021", credit: "Miki Galloway" },
  { name: "The Sound of Music", img: backstage, focus: "50% 30%", role: "Backstage", line: "Lyric Theatre of Oklahoma, 2023", credit: "Bailey Maxwell" },
  { name: "Oklahoma!", img: oklahoma, focus: "55% 50%", role: "Female swing", line: "Lyric Theatre’s Oklahoma! Interactive tour, 2022–23", credit: "Miki Galloway" },
  { name: "Yes! The Musical", img: yes, focus: "40% 50%", role: "Ashley, the bride", line: "In concert in Oklahoma City, 2022", credit: "Yes! The Musical" },
  { name: "Red, White & Boom", img: phil, focus: "50% 50%", role: "Independence Day concert", line: "OKC Philharmonic at Scissortail Park, 2023", credit: "Alonzo J. Adams for The Oklahoman" },
  { name: "In the paper", img: press, focus: "50% 0%", role: "Oklahoma! turns 80", line: "The Oklahoman’s feature, with our touring cast", credit: "The Oklahoman" },
];

const videos = [
  { id: "3Y97SEG7_xg", song: "What Baking Can Do", from: "Waitress", with: "Accompanied by Matthew Stephenson" },
  { id: "9bVsvoPwEVU", song: "Someone Woke Up", from: "Do I Hear a Waltz?", with: "Accompanied by Reagan Castille at The Chain Theatre, NYC" },
];

// TODO: paste her real profile URLs here. A blank url renders as a non-clickable placeholder.
const socials = [
  { name: "Instagram", url: "", icon: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17 7h.01" /></> },
  { name: "TikTok", url: "", icon: <><path d="M14 4v11a4 4 0 1 1-4-4" /><path d="M14 4c.5 3 2.5 4.5 5 4.7" /></> },
  { name: "YouTube", url: "", icon: <><rect x="2.5" y="5.5" width="19" height="13" rx="4" /><path d="m10 9 5 3-5 3z" /></> },
  { name: "Facebook", url: "", icon: <path d="M15 4h-1.500A3.500 3.500 0 0 0 10 7.500V20M7 12h7" /> },
];

const Socials = () => (
  <ul className="socials">
    {socials.map(({ name, url, icon }) => (
      <li key={name}>
        <a href={url || undefined} target="_blank" rel="noreferrer">
          <svg viewBox="0 0 24 24" aria-hidden="true">{icon}</svg>
          {name}
        </a>
      </li>
    ))}
  </ul>
);

const Video = ({ id, song, from, with: by }: (typeof videos)[number]) => {
  const [on, setOn] = useState(false);
  return (
    <figure className="video">
      <div className="frame">
        {on ? (
          <iframe src={`https://www.youtube.com/embed/${id}?autoplay=1`} title={song} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
        ) : (
          <button onClick={() => setOn(true)} aria-label={`Play ${song}`}>
            <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" />
            <span className="play" aria-hidden="true">▶</span>
          </button>
        )}
      </div>
      <figcaption>
        <strong>{song}</strong> from <em>{from}</em>
        <br />
        {by}
      </figcaption>
    </figure>
  );
};

const ShowPicker = () => {
  const [i, setI] = useState(0);
  const show = shows[i];
  return (
    <section id="shows" className="shows">
      <h2>Pick a show</h2>
      <div className="picker" role="group" aria-label="Shows">
        {shows.map((s, n) => (
          <button key={s.name} aria-pressed={n === i} onClick={() => setI(n)}>
            <img src={s.img} alt="" style={{ objectPosition: s.focus }} />
            <span>{s.name}</span>
          </button>
        ))}
      </div>
      <figure className="stage" aria-live="polite">
        <img key={show.name} src={show.img} alt={`${show.name}: ${show.role}`} style={{ objectPosition: show.focus }} />
        <figcaption>
          <h3>{show.name}</h3>
          <p className="part">{show.role}</p>
          <p>{show.line}</p>
          <small>Photo: {show.credit}</small>
        </figcaption>
      </figure>
      <div className="more">
        <p>Also: soloist, Christmas Choral Concert at St. Luke’s United Methodist, OKC, 2022.</p>
        <blockquote>
          “…she lifts the wistful ‘What’s the Use of Wond’rin’ to great heights.”
          <a href="https://www.oklahoman.com/story/entertainment/2022/07/08/dazzling-classic-carousel-worth-a-whirl-for-okc-musical-theater-fans/65368129007/" target="_blank" rel="noreferrer">Brandy McDonnell, The Oklahoman</a>
        </blockquote>
        <a className="btn" href={RESUME} target="_blank" rel="noreferrer">See my full résumé</a>
      </div>
    </section>
  );
};

// bulbs trace the mirror: up the left side, over the arch, down the right
const bulbs = Array.from({ length: 23 }, (_, i) => {
  const arch = i >= 6 && i <= 16;
  const angle = ((i - 6) / 10) * Math.PI;
  const drop = i < 6 ? 6 - i : i - 16; // steps below where the arch begins
  const left = arch ? 50 - 47 * Math.cos(angle) : i < 6 ? 3 : 97;
  const top = arch
    ? `calc(50cqw - ${47 * Math.sin(angle)}cqw)`
    : `calc(50cqw + (100% - 50cqw - 14px) * ${drop / 6})`;
  return { left: `${left}%`, top, "--i": i } as CSSProperties;
});

export const GardenRoom = () => (
  <div className="dr">
    <nav>
      <a className="mark" href="#top"><img src="jr-icon.jpg" alt="Julianne Reynolds, home" /></a>
      <a href="#about">About</a>
      <a href="#watch">Watch</a>
      <a href="#shows">Shows</a>
      <a href="#lessons">Lessons</a>
      <a className="pill" href="#contact">Contact</a>
    </nav>

    <header id="top">
      <div>
        <h1>Julianne Reynolds</h1>
        <p className="role">Performer & Teacher</p>
        <p>Actor, musician and voice teacher, at home in New York City and Oklahoma City.</p>
        <div className="actions">
          <a className="btn" href="#watch">Watch me sing</a>
          <a className="btn ghost" href="#lessons">Book a voice lesson</a>
        </div>
        <Socials />
      </div>
      <div className="vanity">
        <div className="mirror">
          <img src={headshot} alt="Julianne laughing, in a denim jacket" />
          {bulbs.map((s, i) => <i key={i} style={s} />)}
        </div>
        <p className="sticky">break a leg! ♡</p>
      </div>
    </header>

    <section className="rave">
      <blockquote>“Julianne Reynolds is angelic and loving as Julie Jordan.”</blockquote>
      <a href="https://www.broadwayworld.com/oklahoma/article/Review-Lyric-Theatres-CAROUSEL-Dazzles-on-the-Civic-Center-stage-20220707" target="_blank" rel="noreferrer">
        Adrienne Proctor, BroadwayWorld
      </a>
    </section>

    <section id="about" className="about">
      <figure className="polaroid big">
        <img src={profile} alt="Julianne smiling in profile" />
        <figcaption>hi, I’m Julianne!</figcaption>
      </figure>
      <div>
        <h2>A little about me</h2>
        <p>I’m a New Mexico-raised, Oklahoma City University-trained actor, musician, and voice teacher. I am a devotee of the unique power of performance and collective creative expression, whether on stage, on screen, in rehearsal, or in a classroom.</p>
        <p>Nothing makes me happier than collaborating with others on a shared artistic vision.</p>
        <h3>When I’m not on stage</h3>
        <ul className="stickers">
          <li>🎮 gaming</li>
          <li>📷 Fujifilm photos with my husband, Darren</li>
          <li>🐈 cuddling my cat, Bingley</li>
        </ul>
      </div>
    </section>

    <section id="watch" className="watch">
      <h2>Watch me sing</h2>
      <div className="videos">{videos.map((v) => <Video key={v.id} {...v} />)}</div>
    </section>

    <ShowPicker />

    <section id="lessons" className="lessons">
      <div className="ticket">
        <div>
          <h2>Come sing with me</h2>
          <p>I teach private voice lessons in person or virtually, with students of all ages and across multiple styles of singing.</p>
          <a className="btn" href={LESSONS}>Ask about lessons</a>
        </div>
        <p className="stub">admit one singer</p>
      </div>
    </section>

    <section id="contact" className="contact">
      <h2>Say hello</h2>
      <div className="cards">
        <div>
          <h3>Booking</h3>
          <p>Christopher Silveri, Center Stage Management NYC</p>
          <a href="mailto:christopher@csmanagementnyc.com">christopher@csmanagementnyc.com</a>
        </div>
        <div>
          <h3>Lessons and everything else</h3>
          <p>Write to me directly.</p>
          <a href={LESSONS}>julianne.e.reynolds@gmail.com</a>
        </div>
        <div>
          <h3>For casting</h3>
          <p>Headshot and résumé in one download.</p>
          <a href={HEADSHOT} target="_blank" rel="noreferrer">Download headshot and résumé</a>
        </div>
      </div>
      <div className="follow">
        <h3>Follow along</h3>
        <Socials />
      </div>
    </section>

    <footer>
      <p>Julianne Reynolds</p>
      <Socials />
      <small>Headshots by Leslie Hassler Studio, makeup by Juliet Jane, retouching by Fyzal J.</small>
    </footer>
  </div>
);
