"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const ratingData = [
  { rating: "5 Stars", reviews: 120 },
  { rating: "4 Stars", reviews: 85 },
  { rating: "3 Stars", reviews: 35 },
  { rating: "2 Stars", reviews: 12 },
  { rating: "1 Star", reviews: 8 },
];

const monthlyData = [
  { month: "Jan", reviews: 20 },
  { month: "Feb", reviews: 35 },
  { month: "Mar", reviews: 28 },
  { month: "Apr", reviews: 45 },
  { month: "May", reviews: 60 },
  { month: "Jun", reviews: 75 },
];

const sentimentData = [
  { name: "Positive", value: 75 },
  { name: "Neutral", value: 18 },
  { name: "Negative", value: 7 },
];

const COLORS = ["#16a34a", "#eab308", "#dc2626"];

export default function Reviews() {
  return (
    <section className="mt-12 space-y-8">
      <div>
        <h2 className="text-2xl font-bold">
          Customer Review Analytics
        </h2>
        <p className="text-gray-500 mt-1">
          Insights from customer feedback and ratings.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-xl shadow">
          <p className="text-gray-500">Average Rating</p>
          <p className="text-3xl font-bold mt-2">4.7 / 5</p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <p className="text-gray-500">Total Reviews</p>
          <p className="text-3xl font-bold mt-2">260</p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <p className="text-gray-500">Positive Feedback</p>
          <p className="text-3xl font-bold mt-2">75%</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-5 rounded-xl shadow">
          <h3 className="font-semibold mb-4">Rating Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ratingData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="rating" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="reviews" fill="#2563eb" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h3 className="font-semibold mb-4">Customer Sentiment</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sentimentData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={85}
                  label
                >
                  {sentimentData.map((entry, index) => (
                    <Cell key={entry.name} fill={COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white p-5 rounded-xl shadow">
        <h3 className="font-semibold mb-4">Monthly Review Activity</h3>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="reviews" fill="#7c3aed" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}