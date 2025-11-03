import Navigation from "../components/Navigation";
import Sidebar from "../components/Sidebar";
import PortfolioCard from "../components/PortfolioCard";
import HoldingsSection from '../components/HoldingsSection.jsx';
import { useAuth } from "../context/AuthContext.jsx";

function Homepage(){
    const { userData, portfolio, portfolioValue, loading } = useAuth();
    if (loading) {
        return <p className="text-gray-400 text-center">Loading portfolio...</p>;
    }
    if (!userData) {
        return (
        <p className="text-gray-400 text-center">
            No portfolio data found. 
        </p>
        );
    }
    return (
        <div>
            <PortfolioCard userData={userData} portfolioValue={portfolioValue}/>
            <br className="mb-8"/>
            <HoldingsSection portfolio={portfolio}/>
        </div>
    );
}

export default Homepage;