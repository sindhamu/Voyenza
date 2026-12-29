import React, { useState } from "react";
import { HashRouter as BrowserRouter, Routes, Route, Link } from "react-router-dom";

const destinations = [
  ["Goa", "goa.jpg"], ["Manali", "manali.jpg"], ["Kerala", "kerala.jpg"],
  ["Dubai", "dubai.jpg"], ["Paris", "paris.jpg"], ["Tokyo", "tokyo.jpg"],
  ["Rome", "rome.jpg"], ["London", "london.jpg"], ["Brazil", "brazil.jpg"]
];

const countryInfo = {
  Japan: ["Japanese Yen (¥)", "Konnichiwa - Hello, Arigatou - Thank you", "Respect local customs and be punctual."],
  France: ["Euro (€)", "Bonjour - Hello, Merci - Thank you", "Learn basic French greetings."],
  Dubai: ["UAE Dirham (AED)", "Marhaba - Hello, Shukran - Thank you", "Dress respectfully in public places."],
  Thailand: ["Thai Baht (฿)", "Sawasdee - Hello, Khop Khun - Thank you", "Dress respectfully at temples."],
  Italy: ["Euro (€)", "Ciao - Hello, Grazie - Thank you", "Respect historical places."],
  UK: ["British Pound (£)", "Hello - Hello, Thank you - Thank you", "Carry an umbrella and follow local rules."]
};

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark custom-nav">
      <div className="container-fluid">
        <Link className="navbar-brand logo" to="/">VOYENZA.</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navMenu">
          <div className="navbar-nav ms-auto">
            <Link className="nav-link" to="/">Home</Link>
            <Link className="nav-link" to="/about">About</Link>
            <Link className="nav-link" to="/book">Book</Link>
            <Link className="nav-link" to="/budget">Budget</Link>
            <Link className="nav-link" to="/know">Know Before You Go</Link>
            <Link className="nav-link" to="/contact">Contact</Link>
            <Link className="nav-link" to="/signup">Sign Up</Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

function Footer() {
  return (
    <footer>
      <h2>VOYENZA.</h2>
      <p>Explore More. Experience More. Travel Better.</p>
      <p>© 2026 VOYENZA</p>
    </footer>
  );
}

function Layout({ children }) {
  return <><Navbar />{children}<Footer /></>;
}

function Home() {
  return (
    <section className="home">
      <div>
        <small>YOUR JOURNEY, REIMAGINED</small>
        <h1>The World Is Yours To Discover.</h1>
        <p>Plan your trip, manage your budget and travel smarter with VOYENZA.</p>
        <Link className="btn custom-btn" to="/book">Explore Destinations</Link>
      </div>
    </section>
  );
}

function About() {
  return (
    <section>
      <small>GET TO KNOW US</small>
      <h2 className="section-title">About VOYENZA</h2>
      <div className="about row align-items-center">
        <div className="col-md-5">
          <img src="/images/about.gif" alt="VOYENZA Travel" />
        </div>
        <div className="col-md-7">
          <h2>Travel is more than reaching a destination.</h2>
          <p>VOYENZA helps you explore destinations, plan trips, calculate expenses and learn important travel information.</p>
          <div className="row g-3">
            <div className="col-md-4"><div className="mini-card"><h3>Explore</h3><p>Discover destinations.</p></div></div>
            <div className="col-md-4"><div className="mini-card"><h3>Plan</h3><p>Organise your journey.</p></div></div>
            <div className="col-md-4"><div className="mini-card"><h3>Budget</h3><p>Estimate your expenses.</p></div></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Book() {
  const [form, setForm] = useState({name:"", destination:"", date:"", people:"", type:""});
  const [message, setMessage] = useState("");

  function bookTrip(e) {
    e.preventDefault();
    if (!form.name || !form.destination || !form.people) {
      setMessage("Please fill all the details!");
    } else {
      setMessage(`Thank you ${form.name}! Your trip to ${form.destination} is planned successfully.`);
    }
  }

  return (
    <section className="pink">
      <small>FIND YOUR NEXT DESTINATION</small>
      <h2 className="section-title">Book Your Trip</h2>
      <div className="row g-4">
        {destinations.map(([name, image]) => (
          <div className="col-md-4 col-sm-6" key={name}>
            <div className="place-card">
              <img src={`/images/${image}`} alt={name} />
              <h3>{name}</h3>
            </div>
          </div>
        ))}
      </div>

      <form className="form-box" onSubmit={bookTrip}>
        <h2>Plan Your Journey</h2>
        <input className="form-control" placeholder="Your Name" value={form.name}
          onChange={e => setForm({...form, name:e.target.value})} />
        <select className="form-select" value={form.destination}
          onChange={e => setForm({...form, destination:e.target.value})}>
          <option value="">Choose Destination</option>
          {destinations.map(([name]) => <option key={name}>{name}</option>)}
        </select>
        <input className="form-control" type="date" value={form.date}
          onChange={e => setForm({...form, date:e.target.value})} />
        <input className="form-control" type="number" min="1" placeholder="Number of People"
          value={form.people} onChange={e => setForm({...form, people:e.target.value})} />
        <select className="form-select" value={form.type}
          onChange={e => setForm({...form, type:e.target.value})}>
          <option value="">Trip Type</option>
          <option>Adventure</option><option>Relaxation</option><option>Family</option><option>Solo</option>
        </select>
        <button className="btn custom-btn w-100" type="submit">Book Trip</button>
        {message && <p className="message">{message}</p>}
      </form>
    </section>
  );
}
function Budget() {
  const [budget, setBudget] = useState("");
  const [people, setPeople] = useState("");
  const [result, setResult] = useState(null);

  function calculateBudget(e) {
    e.preventDefault();

    if (budget === "" || people === "") {
      setResult({ error: "Please enter the budget and number of people!" });
      return;
    }

    const total = Number(budget);
    const numberOfPeople = Number(people);

    // Divide total budget into categories
    const accommodation = total * 0.30;
    const food = total * 0.20;
    const travel = total * 0.35;
    const activities = total * 0.15;

    // Calculate per person
    const perPerson = total / numberOfPeople;

    setResult({
      total,
      perPerson,
      accommodation,
      food,
      travel,
      activities,
      accommodationPerson: accommodation / numberOfPeople,
      foodPerson: food / numberOfPeople,
      travelPerson: travel / numberOfPeople,
      activitiesPerson: activities / numberOfPeople
    });
  }

  return (
    <section>
      <div className="text-center">
        <small>PLAN YOUR JOURNEY</small>

        <h2 className="section-title">
          Trip Budget Calculator
        </h2>

        <p>
          Enter your total budget and number of people.
        </p>
      </div>

      <form className="form-box" onSubmit={calculateBudget}>

        <h2>Enter Your Trip Details</h2>

        <label>Total Budget (₹)</label>

        <input
          className="form-control"
          type="number"
          min="1"
          placeholder="Example: 30000"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
        />

        <label>Number of People</label>

        <input
          className="form-control"
          type="number"
          min="1"
          placeholder="Example: 3"
          value={people}
          onChange={(e) => setPeople(e.target.value)}
        />

        <button
          className="btn custom-btn w-100"
          type="submit"
        >
          Calculate Budget
        </button>

        {result && (
          result.error ? (
            <div className="result-box text-danger">
              {result.error}
            </div>
          ) : (
            <div className="result-box text-start">

              <h4>💰 Your Trip Budget</h4>

              <p>
                <b>Total Budget:</b> ₹{result.total.toFixed(2)}
              </p>

              <p>
                <b>👥 Number of People:</b> {people}
              </p>

              <p>
                <b>💵 Budget Per Person:</b>
                ₹{result.perPerson.toFixed(2)}
              </p>

              <hr />

              <p>
                <b>🏨 Accommodation (30%):</b>
                ₹{result.accommodation.toFixed(2)}
                <br />
                <small>
                  Per person: ₹{result.accommodationPerson.toFixed(2)}
                </small>
              </p>

              <p>
                <b>🍴 Food (20%):</b>
                ₹{result.food.toFixed(2)}
                <br />
                <small>
                  Per person: ₹{result.foodPerson.toFixed(2)}
                </small>
              </p>

              <p>
                <b>🚆 Travel (35%):</b>
                ₹{result.travel.toFixed(2)}
                <br />
                <small>
                  Per person: ₹{result.travelPerson.toFixed(2)}
                </small>
              </p>

              <p>
                <b>🎟️ Activities (15%):</b>
                ₹{result.activities.toFixed(2)}
                <br />
                <small>
                  Per person: ₹{result.activitiesPerson.toFixed(2)}
                </small>
              </p>

            </div>
          )
        )}

      </form>
    </section>
  );
}

function Know() {
  const [selected, setSelected] = useState("");
  return (
    <section className="pink">
      <small>TRAVEL WITH CONFIDENCE</small>
      <h2 className="section-title">Know Before You Go</h2>
      <div className="row g-4">
        {[
          ["Japan","japan.jpg","🇯🇵"],["France","france.jpg","🇫🇷"],["Dubai","dubai.jpg","🇦🇪"],
          ["Thailand","thailand.jpg","🇹🇭"],["Italy","italy.jpg","🇮🇹"],["UK","london.jpg","🇬🇧"]
        ].map(([name,image,flag]) => (
          <div className="col-md-4 col-sm-6" key={name}>
            <div className="country-card" onClick={()=>setSelected(name)}>
              <img src={`/images/${image}`} alt={name} />
              <h3>{flag} {name}</h3>
            </div>
          </div>
        ))}
      </div>
      <div className="info-box">
        {!selected ? "Click a country to know more." : (
          <>
            <h3>{selected}</h3>
            <p><b>Currency:</b> {countryInfo[selected][0]}</p>
            <p><b>Phrases:</b> {countryInfo[selected][1]}</p>
            <p><b>Know:</b> {countryInfo[selected][2]}</p>
          </>
        )}
      </div>
    </section>
  );
}

function Contact() {
  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [message,setMessage] = useState("");
  function contactUs(e) {
    e.preventDefault();
    if (!name || !email) setMessage("Please fill all the details!");
    else if (!email.includes("@") || !email.includes(".")) setMessage("Please enter a valid email!");
    else setMessage("Thank you! Your message has been sent.");
  }
  return (
    <section className="pink">
      <small>WE WOULD LOVE TO HEAR FROM YOU</small>
      <h2 className="section-title">Contact Us</h2>
      <form className="form-box" onSubmit={contactUs}>
        <h2>Get In Touch</h2>
        <input className="form-control" placeholder="Your Name" value={name} onChange={e=>setName(e.target.value)} />
        <input className="form-control" type="email" placeholder="Your Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <textarea className="form-control" placeholder="Your Message"></textarea>
        <button className="btn custom-btn w-100" type="submit">Send Message</button>
        {message && <p className="message">{message}</p>}
      </form>
    </section>
  );
}

function Signup() {
  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [message,setMessage] = useState("");

  function signUp(e) {
    e.preventDefault();
    if (!name || !email || !password) setMessage("Please fill all the details!");
    else if (!email.includes("@") || !email.includes(".")) setMessage("Please enter a valid email!");
    else if (password.length < 6) setMessage("Password must be at least 6 characters!");
    else setMessage("Account created successfully!");
  }

  return (
    <section className="pink">
      <small>JOIN VOYENZA</small>
      <h2 className="section-title">Create Your Account</h2>
      <form className="form-box" onSubmit={signUp}>
        <input className="form-control" placeholder="Your Name" value={name} onChange={e=>setName(e.target.value)} />
        <input className="form-control" type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="form-control" type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="btn custom-btn w-100" type="submit">Create Account</button>
        {message && <p className="message">{message}</p>}
      </form>
    </section>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/book" element={<Book />} />
          <Route path="/budget" element={<Budget />} />
          <Route path="/know" element={<Know />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}