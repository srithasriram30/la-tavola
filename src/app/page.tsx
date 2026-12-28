type MenuItem = {
  id: string;
  name: string;
  priceCents: number;
  isAvailable: boolean;
};

const menuItems: MenuItem[] = [
  {
    id: "margherita",
    name: "Pizza Margherita",
    priceCents: 1800,
    isAvailable: true,
  },
  {
    id: "tagliatelle-al-ragu",
    name: "Tagliatelle al Ragù",
    priceCents: 2250,
    isAvailable: true,
  },
  { id: "tiramisu", name: "Tiramisù", priceCents: 1100, isAvailable: false },
];

const formatPrice = (priceCents: number) => {
  const priceDollars = priceCents / 100;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "SGD",
  }).format(priceDollars);
};

export default function MenuPage() {
  return (
    <main className="mx-auto w-full max-w-2xl p-6">
      <h1 className="text-3xl font-bold">La Tavola</h1>

      <ul className="mt-6 space-y-4">
        {menuItems.map((item) => (
          <li key={item.id} className="rounded-lg border p-4">
            <h2 className="font-semibold">{item.name}</h2>
            <p>{formatPrice(item.priceCents)}</p>
            {item.isAvailable ? (
              <p className="text-green-600">Available</p>
            ) : (
              <p className="text-red-600">Not Available</p>
            )}
          </li>
        ))}
      </ul>
    </main>
  );
}
