import Img from "./components/Img";

export const metadata = { title: "Page not found | SKY Yoga & Meditation" };

export default function NotFound() {
  return (
    <main className="nf">
      <div className="nf-sun" aria-hidden="true" />
      <Img name="logo" alt="SKY Yoga & Meditation" sizes="96px" className="nf-logo" />
      <h1>This path leads back to the shala</h1>
      <p>The page you are looking for has moved. Everything about our trainings, rooms and 2027 dates is on one page now.</p>
      <div className="nf-actions">
        <a className="btn btn-sun" href="/#trainings">See the trainings</a>
        <a className="btn btn-ghost" href="/#book">Book 2027</a>
      </div>
    </main>
  );
}
