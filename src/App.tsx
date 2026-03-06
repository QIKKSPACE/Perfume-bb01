


const categoryTabs = ["ALL", "SUNSHINE", "PUPPY", "PERFUME WEAR"];

const products = [
  {
    id: "12001748",
    name: "PERFUME LIMITED SUNSHINE",
    note: "Angelica | Muguet | Cloud Armor",
    size: "45mL",
    price: "₩ 215,000",
    image:
      "https://web-resource.tamburins.com/catalog/product/12001748/6ddb0829-13e9-4485-a37b-3efd9786fa3d/thumbnail_45ml_Perfume_Sunshine_v3.jpg",
  },
  {
    id: "12001681",
    name: "PERFUME SUNSHINE",
    note: "Angelica | Muguet | Cloud Armor",
    size: "50mL",
    price: "₩ 165,000",
    image:
      "https://web-resource.tamburins.com/catalog/product/12001681/dc58d104-21ff-4c78-beaa-12d38c1d453f/thumbnail_50ml_Perfume_Sunshine_v2.jpg",
  },
  {
    id: "12001687",
    name: "PERFUME SUNSHINE",
    note: "Angelica | Muguet | Cloud Armor",
    size: "11mL",
    price: "₩ 45,000",
    image:
      "https://web-resource.tamburins.com/catalog/product/12001687/c5960850-74be-42f6-a8e9-e51c2a333e81/thumbnail_11ml_Perfume_Sunshine_v2.jpg",
  },
  {
    id: "12001711",
    name: "PERFUME OIL SUNSHINE",
    note: "Angelica | Muguet | Cloud Armor",
    size: "6mL",
    price: "₩ 43,500",
    image:
      "https://web-resource.tamburins.com/catalog/product/12001711/3d2a001a-e1e1-4679-a750-be7fd591a49a/thumbnail_perfumeOil_sunshine.jpg",
  },
  {
    id: "12001705",
    name: "SHELL PERFUME HAND SUNSHINE",
    note: "Angelica | Muguet | Cloud Armor",
    size: "15mL",
    price: "₩ 18,500",
    image:
      "https://web-resource.tamburins.com/catalog/product/12001705/abfae90a-90ce-452d-8ade-62bf16e9a325/thumbnail_Shell_15ml_Sunshine_v2.jpg",
  },
  {
    id: "12001708",
    name: "SHELL PERFUME HAND PUPPY",
    note: "Nutty Wood | Blue Chamomile | Luminous Aldehydes",
    size: "15mL",
    price: "₩ 18,500",
    image:
      "https://web-resource.tamburins.com/catalog/product/12001708/aedd75bd-a0f6-4e75-ac4a-ec0fbbe7ebf8/thumbnail_Shell_15ml_Puppy_v2.jpg",
  },
  {
    id: "12001760",
    name: "PERFUME BONE SUNSHINE",
    note: "Angelica | Muguet | Cloud Armor",
    size: "20g",
    price: "₩ 58,000",
    image:
      "https://web-resource.tamburins.com/catalog/product/12001760/cf9fc956-9175-47b7-a98d-3dce1b866fec/thumbnail_Bone_Sunshine_v2.jpg",
  },
  {
    id: "12001771",
    name: "PERFUME CANDLE SUNSHINE",
    note: "Angelica | Muguet | Cloud Armor",
    size: "260g",
    price: "₩ 190,000",
    image:
      "https://web-resource.tamburins.com/catalog/product/12001771/812a9521-7a23-40c1-9a98-e72c50c42142/thumbnail_Candle_%E1%84%89%E1%85%A5%E1%86%AB%E1%84%89%E1%85%A3%E1%84%8B%E1%85%B5%E1%86%AB.jpg",
  },
  {
    id: "12001769",
    name: "PERFUME CANDLE PUPPY",
    note: "Nutty Wood | Blue Chamomile | Luminous Aldehydes",
    size: "260g",
    price: "₩ 190,000",
    image:
      "https://web-resource.tamburins.com/catalog/product/12001769/def6c414-8360-43c0-a70b-536c544153a8/thumbnail_Candle_%E1%84%91%E1%85%A5%E1%84%91%E1%85%B5.jpg",
  },
  {
    id: "B120017392",
    name: "CHAIN WEAR PERFUME BLACK",
    note: "CASE WEAR 11ml PERFUME BLACK & CHAIN BLACK",
    size: "WEAR",
    price: "₩ 68,000",
    image:
      "https://web-resource.tamburins.com/catalog/product/B120017392/cc01cd97-f1a5-4ee8-b9ac-3b7b3be796fa/thumbnail_11ml_Chain_Black_Blackcap_v2.jpg",
  },
  {
    id: "B120017352",
    name: "CHAIN WEAR PERFUME BLUE",
    note: "CASE WEAR 11ml PERFUME BLUE & CHAIN BLUE",
    size: "WEAR",
    price: "₩ 68,000",
    image:
      "https://web-resource.tamburins.com/catalog/product/B120017352/086f6859-56ad-467c-a65f-71ce7c14d9bd/thumbnail_11ml_Chain_Blue_Blackcap_v2.jpg",
  },
  {
    id: "B120017372",
    name: "CHAIN WEAR PERFUME WHITE",
    note: "CASE WEAR 11ml PERFUME WHITE & CHAIN WHITE",
    size: "WEAR",
    price: "₩ 68,000",
    image:
      "https://web-resource.tamburins.com/catalog/product/B120017372/3827601d-9efa-43a7-bf60-f1ab65c34b7e/thumbnail_11ml_Chain_White_Blackcap_v2.jpg",
  },
];

export default function App() {
  return (
    <div className="min-h-screen bg-white text-[#1d1d1d]">
      <header className="sticky top-0 z-20 border-b border-[#efefef] bg-white">
        <div className="mx-auto flex h-[70px] max-w-[1300px] items-center justify-between px-4 text-[13px] md:px-8">
          <nav className="hidden items-center gap-6 lg:flex">
            <button className="font-medium">SUNSHINE</button>
            <button>PERFUME</button>
            <button>HAND&LIP</button>
            <button>BODY</button>
            <button>HOME FRAGRANCE</button>
          </nav>
          <div className="text-[16px] font-medium tracking-[0.3em]">TAMBURINS</div>
          <div className="hidden items-center gap-5 text-[12px] lg:flex">
            <button>SEARCH</button>
            <button>MY PAGE</button>
            <button>BAG</button>
          </div>
        </div>
      </header>

      <main className="pb-20">
        <section className="mx-auto max-w-[1300px] px-4 pt-7 md:px-8 md:pt-10">
          <div className="mb-8 flex overflow-x-auto border-b border-[#efefef] text-[13px] md:text-[14px]">
            {categoryTabs.map((tab, index) => (
              <button
                key={tab}
                className={`mr-7 h-10 whitespace-nowrap border-b pb-3 ${
                  index === 0
                    ? "border-[#1d1d1d] font-medium"
                    : "border-transparent text-[#8a8a8a]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-x-3 gap-y-8 md:gap-x-6 md:gap-y-10">
            {products.map((product) => (
              <article key={product.id} className="group">
                <div className="overflow-hidden bg-[#efefef]">
                  <img
                    src={product.image}
                    alt={product.name}
                    width={900}
                    height={1100}
                    className="h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    priority={product.id === "12001748"}
                  />
                </div>
                <div className="px-2 pb-1 pt-3 md:px-5 md:pt-5">
                  <h2 className="mb-1 text-[13px] font-medium leading-[1.4] md:text-[16px]">
                    {product.name}
                    <span className="ml-1 font-normal">{product.size}</span>
                  </h2>
                  <p className="text-[11px] text-[#a4a4a4] md:text-[13px]">{product.note}</p>
                  <p className="mt-2 text-[12px] font-medium md:text-[16px]">{product.price}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
