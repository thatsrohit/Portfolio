import './styles/Loading.css';
import Marquee from 'react-fast-marquee';
export default function Loading({percent}:{percent:number}) {
 return <><div className="loading-header"><a href="/" className="loader-title">rohit.dev</a><div className="loaderGame"><div className="loaderGame-container"><div className="loaderGame-in">{Array.from({length:27},(_,i)=><div className="loaderGame-line" key={i}/>)}</div><div className="loaderGame-ball"/></div></div></div><div className="loading-screen"><div className="loading-marquee"><Marquee><span>Data Team Lead</span><span>Python Automation</span></Marquee></div><div className="loading-wrap"><div className="loading-hover"/><div className="loading-button"><div className="loading-container"><div className="loading-content"><div className="loading-content-in">Loading <span>{Math.min(100,Math.round(percent))}%</span></div></div><div className="loading-box"/></div><div className="loading-content2"><span>Welcome</span></div></div></div></div></>;
}
