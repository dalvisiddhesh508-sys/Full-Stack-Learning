import Footer from "./Components/Footer";
import Header from "./Components/Header";
import UserProfile from "./Components/ProfilePage";



export default function App(){

 
  return (
    
    <div>
    <Header/>
      <UserProfile name="Rahul" age={25} city="Delhi" />
      <UserProfile name="Sanya" age={22} city="Mumbai" />
      <UserProfile name="Amit" age={24} city="Pune" />
      <UserProfile name="Neha" age={23} city="Jaipur" />
      <UserProfile name="Kabir" age={26} city="Bengaluru" />
    <Footer />
    </div>
  );
}