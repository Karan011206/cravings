import { useState } from "react";
import { Link } from "react-router-dom";
import hero from "../assets/hero.png";
import deliveryBoy from "../assets/deliberyboy.png";

import {
  MdOutlineSearch,
  MdOutlineLocationOn,
  MdOutlineArrowOutward,
  MdOutlineStarRate,
  MdOutlineLocalPizza,
  MdOutlineLunchDining,
  MdOutlineRiceBowl,
  MdOutlineSetMeal,
  MdOutlineRamenDining,
  MdOutlineIcecream,
  MdOutlineLocalBar,
  MdOutlineBakeryDining,
} from "react-icons/md";
import { PiStorefront, PiCookingPot, PiMotorcycle, PiMapPinFill } from "react-icons/pi";
import { BsLightningChargeFill } from "react-icons/bs";

const categories = [
  { name: "Pizza", icon: MdOutlineLocalPizza },
  { name: "Burgers", icon: MdOutlineLunchDining },
  { name: "Biryani", icon: MdOutlineRiceBowl },
  { name: "Sushi", icon: MdOutlineSetMeal },
  { name: "Ramen", icon: MdOutlineRamenDining },
  { name: "Desserts", icon: MdOutlineIcecream },
  { name: "Drinks", icon: MdOutlineLocalBar },
  { name: "Bakery", icon: MdOutlineBakeryDining },
];

const steps = [
  {
    n: "01",
    title: "Browse what's nearby",
    body: "Filter by cuisine, price or how fast it can get to you. Every kitchen on Cravings is a five-minute walk from someone's craving.",
    icon: PiStorefront,
  },
  {
    n: "02",
    title: "Order in a couple of taps",
    body: "Pick your plate, add a side you didn't plan on, and pay however suits you. No account juggling, no surprise fees.",
    icon: PiCookingPot,
  },
  {
    n: "03",
    title: "Watch it arrive, live",
    body: "Your rider shows up on the map the second the kitchen hands the bag over, so you know exactly when to set the table.",
    icon: PiMotorcycle,
  },
];

const dishes = [
  { name: "Tandoori Paneer Wrap", place: "Spice Route", price: "249", time: "18 min", rating: "4.8" },
  { name: "Truffle Mushroom Pizza", place: "Forno & Co.", price: "399", time: "25 min", rating: "4.9" },
  { name: "Charred Miso Ramen", place: "Ramen Bar 7", price: "329", time: "22 min", rating: "4.7" },
  { name: "Double Smash Burger", place: "Grillhouse", price: "279", time: "15 min", rating: "4.8" },
  { name: "Mango Sticky Rice", place: "Sweet Theory", price: "179", time: "20 min", rating: "4.9" },
  { name: "Butter Chicken Bowl", place: "Spice Route", price: "319", time: "19 min", rating: "4.8" },
];

const cravingWords = [
  "PIZZA AT MIDNIGHT",
  "BIRYANI ON A TUESDAY",
  "3PM SAMOSAS",
  "SUNDAY DOSA",
  "ICE CREAM IN THE RAIN",
  "RAMEN AFTER WORK",
];

const testimonials = [
  {
    quote: "I ordered at 11:47pm on a whim and the rider was outside by 12:05. Cravings has ruined my ability to cook for myself.",
    name: "Ananya R.",
    role: "Regular, Andheri",
  },
  {
    quote: "The live tracking is what sold me — I can see exactly when to come downstairs instead of hovering by the gate.",
    name: "Devansh K.",
    role: "Regular, Powai",
  },
  {
    quote: "Discovered three neighbourhood kitchens I'd never have found otherwise. My Friday order rotates between all of them now.",
    name: "Meher S.",
    role: "Regular, Bandra",
  },
];

const Home = () => {
  const [query, setQuery] = useState("");
  const [address, setAddress] = useState("");

  return (
    <div className="bg-(--background) text-(--text) overflow-x-hidden">
      {/* ---------- HERO ---------- */}
      <section className="relative">
        <div
          className="absolute -top-24 -right-40 w-[560px] h-[560px] rounded-full bg-(--secondary) opacity-10 blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div className="max-w-6xl mx-auto px-6 pt-14 pb-16 md:pt-20 md:pb-24 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide uppercase bg-(--primary)/8 text-(--primary) px-3 py-1.5 rounded-full">
              <BsLightningChargeFill className="text-(--accent)" />
              Live in 40+ neighbourhoods
            </span>

            <h1 className="mt-5 font-[Bricolage_Grotesque] text-[2.75rem] leading-[1.05] sm:text-6xl font-bold text-(--primary)">
              Whatever you're
              <br />
              craving, it's closer
              <br />
              than you think.
            </h1>

            <p className="mt-5 text-base sm:text-lg text-(--text)/70 max-w-md">
              Order from the kitchens your neighbourhood actually talks about,
              and follow every plate from the stove to your door.
            </p>

            {/* search row */}
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-8 bg-white rounded-2xl shadow-lg shadow-(--primary)/10 p-2 flex flex-col sm:flex-row gap-2 max-w-lg"
            >
              <div className="flex items-center gap-2 px-3 py-2 flex-1 border-b sm:border-b-0 sm:border-r border-(--text)/10">
                <MdOutlineLocationOn className="text-(--accent) text-lg shrink-0" />
                <input
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Delivering to..."
                  className="w-full outline-none text-sm placeholder:text-(--text)/40"
                />
              </div>
              <div className="flex items-center gap-2 px-3 py-2 flex-1">
                <MdOutlineSearch className="text-(--text)/40 text-lg shrink-0" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search dishes or kitchens"
                  className="w-full outline-none text-sm placeholder:text-(--text)/40"
                />
              </div>
              <button
                type="submit"
                className="bg-(--accent) hover:bg-(--accent-dark) text-white text-sm font-semibold rounded-xl px-5 py-3 transition-colors cursor-pointer"
              >
                Find food
              </button>
            </form>

            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-(--text)/60">
              <span>600+ local kitchens</span>
              <span>22 min average delivery</span>
              <span>4.8★ average rating</span>
            </div>
          </div>

          <div className="relative flex justify-center md:justify-end">
            <div className="relative w-full max-w-md">
              <div className="absolute inset-6 bg-(--primary) rounded-[2.5rem] -z-10" />
              <img
                src={hero}
                alt="A spread of freshly prepared dishes available on Cravings"
                className="w-full rounded-[2rem] animate-float-slow"
              />
              <div className="absolute -bottom-5 -left-5 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-(--success)/10 flex items-center justify-center text-(--success)">
                  <PiMotorcycle />
                </div>
                <div>
                  <p className="text-sm font-semibold leading-tight">On its way</p>
                  <p className="text-xs text-(--text)/50 font-[IBM_Plex_Mono]">ETA 9 min</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- CRAVING MARQUEE ---------- */}
      <section className="bg-(--primary) py-4 overflow-hidden -rotate-1 scale-105">
        <div className="flex whitespace-nowrap animate-marquee">
          {[...cravingWords, ...cravingWords].map((word, i) => (
            <span
              key={i}
              className="font-[Bricolage_Grotesque] text-(--primary-text)/90 text-lg sm:text-2xl font-semibold px-8 flex items-center gap-8"
            >
              {word}
              <span className="text-(--accent)">✦</span>
            </span>
          ))}
        </div>
      </section>

      {/* ---------- CATEGORIES ---------- */}
      <section className="max-w-6xl mx-auto px-6 py-16 sm:py-20">
        <div className="flex items-end justify-between mb-8">
          <h2 className="font-[Bricolage_Grotesque] text-2xl sm:text-3xl font-bold text-(--primary)">
            Pick a craving
          </h2>
          <span className="text-sm text-(--text)/50 hidden sm:block">
            8 categories, hundreds of kitchens
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {categories.map(({ name, icon: Icon }) => (
            <button
              key={name}
              className="group bg-white rounded-2xl p-5 flex flex-col items-start gap-3 text-left hover:-translate-y-1 hover:shadow-lg transition-all cursor-pointer"
            >
              <span className="w-11 h-11 rounded-xl bg-(--accent)/10 text-(--accent) flex items-center justify-center text-xl group-hover:bg-(--accent) group-hover:text-white transition-colors">
                <Icon />
              </span>
              <span className="font-semibold text-sm">{name}</span>
            </button>
          ))}
        </div>
      </section>

      {/* ---------- HOW IT WORKS ---------- */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="font-[Bricolage_Grotesque] text-2xl sm:text-3xl font-bold text-(--primary) mb-10">
            From craving to doorstep, in three steps
          </h2>
          <div className="grid sm:grid-cols-3 gap-8">
            {steps.map(({ n, title, body, icon: Icon }) => (
              <div key={n} className="relative pl-2">
                <div className="flex items-center gap-3 mb-3">
                  <span className="font-[IBM_Plex_Mono] text-(--accent) text-sm">{n}</span>
                  <span className="h-px flex-1 bg-(--text)/10" />
                  <Icon className="text-(--primary) text-xl" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{title}</h3>
                <p className="text-sm text-(--text)/60 leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- LIVE TRACKING / ROUTE ---------- */}
      <section className="max-w-6xl mx-auto px-6 py-16 sm:py-20 grid md:grid-cols-2 gap-12 items-center">
        <div className="order-2 md:order-1">
          <span className="text-xs font-semibold tracking-wide uppercase text-(--accent)">
            Kitchen to doorstep
          </span>
          <h2 className="font-[Bricolage_Grotesque] text-2xl sm:text-3xl font-bold text-(--primary) mt-2 mb-4">
            Track the whole trip, not just a status label
          </h2>
          <p className="text-(--text)/70 mb-6 max-w-md">
            No more "preparing" for twenty minutes straight. See the exact
            moment your rider leaves the kitchen and follow their route,
            street by street, until they're outside.
          </p>

          <div className="bg-white rounded-2xl shadow-md p-5 max-w-sm">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-semibold">Order #CR-3391</span>
              <span className="font-[IBM_Plex_Mono] text-xs text-(--success) bg-(--success)/10 px-2 py-1 rounded-full">
                On the way
              </span>
            </div>
            <div className="flex items-center gap-2">
              <PiStorefront className="text-(--primary)" />
              <div className="flex-1 h-1 rounded-full bg-(--text)/10 overflow-hidden">
                <div className="h-full w-2/3 bg-(--accent) rounded-full" />
              </div>
              <PiMapPinFill className="text-(--accent)" />
            </div>
            <p className="text-xs text-(--text)/50 mt-3 font-[IBM_Plex_Mono]">
              Rider Suresh · 1.4 km away · ETA 9 min
            </p>
          </div>
        </div>

        <div className="order-1 md:order-2 relative h-72 sm:h-96">
          <svg
            viewBox="0 0 300 300"
            className="absolute inset-0 w-full h-full"
            aria-hidden="true"
          >
            <path
              d="M40 250 C 90 180, 60 100, 150 90 S 260 60, 250 30"
              fill="none"
              stroke="var(--route-line)"
              strokeOpacity="0.25"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="2 12"
              className="animate-route-dash"
            />
            <circle cx="40" cy="250" r="6" fill="var(--primary)" />
            <circle cx="250" cy="30" r="6" fill="var(--accent)" />
          </svg>
          <span className="absolute left-2 bottom-8 text-xs font-[IBM_Plex_Mono] text-(--primary) bg-white/80 px-2 py-1 rounded-md">
            Kitchen
          </span>
          <span className="absolute right-0 top-2 text-xs font-[IBM_Plex_Mono] text-(--accent-dark) bg-white/80 px-2 py-1 rounded-md">
            Your door
          </span>
          <img
            src={deliveryBoy}
            alt="A Cravings delivery rider on a scooter"
            className="absolute w-40 sm:w-56 left-1/2 top-1/3 -translate-x-1/2 animate-float-slow"
          />
        </div>
      </section>

      {/* ---------- FEATURED DISHES ---------- */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-end justify-between mb-8">
            <h2 className="font-[Bricolage_Grotesque] text-2xl sm:text-3xl font-bold text-(--primary)">
              Ordered the most this week
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {dishes.map((dish) => (
              <div
                key={dish.name}
                className="bg-(--background) rounded-2xl p-5 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold">{dish.name}</h3>
                    <p className="text-sm text-(--text)/50">{dish.place}</p>
                  </div>
                  <span className="flex items-center gap-1 text-xs font-[IBM_Plex_Mono] text-(--warning)">
                    <MdOutlineStarRate />
                    {dish.rating}
                  </span>
                </div>
                <div className="flex items-center justify-between mt-4">
                  <span className="font-[IBM_Plex_Mono] text-sm">
                    ₹{dish.price} · {dish.time}
                  </span>
                  <button className="text-(--accent) hover:text-(--accent-dark) text-sm font-semibold cursor-pointer">
                    Add
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- TESTIMONIALS ---------- */}
      <section className="max-w-6xl mx-auto px-6 py-16 sm:py-20">
        <h2 className="font-[Bricolage_Grotesque] text-2xl sm:text-3xl font-bold text-(--primary) mb-10">
          Neighbours, mid-craving
        </h2>
        <div className="grid sm:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-white rounded-2xl p-6 shadow-sm">
              <p className="text-sm text-(--text)/75 leading-relaxed mb-4">
                "{t.quote}"
              </p>
              <p className="text-sm font-semibold">{t.name}</p>
              <p className="text-xs text-(--text)/50">{t.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- CTA BANNER ---------- */}
      <section className="bg-(--primary) py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-[Bricolage_Grotesque] text-2xl sm:text-3xl font-bold text-(--primary-text)">
              Craving something already?
            </h2>
            <p className="text-(--primary-text)/70 mt-2">
              Create an account and your next order takes under a minute.
            </p>
          </div>
          <div className="flex gap-3 shrink-0">
            <Link
              to="/register"
              className="bg-(--accent) hover:bg-(--accent-dark) text-white font-semibold px-6 py-3 rounded-xl transition-colors inline-flex items-center gap-2"
            >
              Get started
              <MdOutlineArrowOutward />
            </Link>
            <Link
              to="/login"
              className="border border-(--primary-text)/30 text-(--primary-text) font-semibold px-6 py-3 rounded-xl hover:bg-(--primary-text)/10 transition-colors"
            >
              Log in
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
