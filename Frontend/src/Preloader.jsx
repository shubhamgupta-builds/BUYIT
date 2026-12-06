
import './Preloader.css';

export default function Preloader() {
    return (
        <div className="buyit-preloader">
            <div className="preloader-content">
                <h1>BUYIT<span>.</span></h1>
                <div className="preloader-track">
                    <div className="preloader-progress"></div>
                </div>
                <p>SMART CHOICES. BETTER LIVING.</p>
            </div>
        </div>
    );
}
