
const reviews = [
  {
    name: "Aarav Sharma",
    rating: 5,
    comment: "Excellent quality and great value for money!",
  },
  {
    name: "Priya Verma",
    rating: 4,
    comment: "Really good product. The experience has been great.",
  },
  {
    name: "Rahul Mehta",
    rating: 5,
    comment: "Amazing product. Would definitely recommend it.",
  },
];

export default function Reviews() {
  return (
    <section className="mt-10 bg-white p-6 rounded-xl shadow">
      <h2 className="text-2xl font-bold mb-5">
        Customer Reviews
      </h2>

      <div className="mb-6">
        <p className="text-3xl font-bold">4.7/5</p>
        <p className="text-yellow-500">★★★★★</p>
        <p className="text-gray-500 text-sm">
          Based on customer feedback
        </p>
      </div>

      <div className="space-y-5">
        {reviews.map((review) => (
          <div key={review.name} className="border-t pt-4">
            <h3 className="font-semibold">{review.name}</h3>
            <p className="text-yellow-500">
              {"★".repeat(review.rating)}
              {"☆".repeat(5 - review.rating)}
            </p>
            <p className="text-gray-600 mt-1">
              {review.comment}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
