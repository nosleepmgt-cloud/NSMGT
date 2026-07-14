import CinematicLanding from './components/CinematicLanding';

export default function App() {
  return <CinematicLanding onEnterHQ={() => {
    window.location.href = 'mailto:management@nosleepmgt.com?subject=HQOS%20Access%20Request';
  }} />;
}
