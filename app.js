var allProducts = {
  beautyProducts: {
    skincare: {
      ponds: {
        lotion: {
          name: "ponds moisturizing lotion",
          price: 500,
          src: "https://m.media-amazon.com/images/I/51ZYXwkz+BL._AC_UF1000,1000_QL80_.jpg",
          description:
            "POND'S Moisturising Lotion is a light, non-greasy lotion that gives you silky smooth skin. Its unique formulation is enriched with vitamins that soften your skin.",
        },
        "face wash": {
          name: "ponds face wash",
          price: 1500,
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzePUjKEDICzFk-sh_D6nHmuM-tx1d1Xl9R9UlNf82HawCUcl6LgWtyBE&s=10",
          description:
            "POND'S face wash is a light, non-greasy lotion that gives you silky smooth skin. Its unique formulation is enriched with vitamins that soften your skin.",
        },
        "vanishing cream": {
          name: "ponds vanishing cream",
          price: 2500,
          src: "https://incidecoder-content.storage.googleapis.com/907ce30a-0190-48cf-a8c6-30b369e880c1/products/ponds-lasting-oil-control-vanishing-cream/ponds-lasting-oil-control-vanishing-cream_front_photo_300x300@2x.webp",
          description:
            "POND'S vanishing cream is a light, non-greasy lotion that gives you silky smooth skin. Its unique formulation is enriched with vitamins that soften your skin.",
        },
      },
      vaseline: {
        lotion: {
          name: "vaseline moisturizing lotion",
          price: 500,
          src: "https://www.caretobeauty.com/cdn-cgi/image/width=1600,height=1600,f=auto/media/catalog/product//v/a/vaseline-intensive-care-mature-skin-rejuvenation-body-lotion-400ml_1.jpg",
          description:
            "vaseline'S Moisturising Lotion is a light, non-greasy lotion that gives you silky smooth skin. Its unique formulation is enriched with vitamins that soften your skin.",
        },
        "face wash": {
          name: "vaseline face wash",
          price: 1500,
          src: "https://www.myvitaminstore.pk/cdn/shop/files/vaseline-men-anti-acne-face-wash-100g-832793.jpg?v=1713784300",
          description:
            "vaseline'S face wash is a light, non-greasy lotion that gives you silky smooth skin. Its unique formulation is enriched with vitamins that soften your skin.",
        },
        "vanishing cream": {
          name: "vaseline vanishing cream",
          price: 2500,
          src: "https://www.myvitaminstore.pk/cdn/shop/files/vaseline-intensive-care-dry-skin-repair-lotion-400ml-919996.jpg?v=1713783862",
          description:
            "vaseline'S vanishing cream is a light, non-greasy lotion that gives you silky smooth skin. Its unique formulation is enriched with vitamins that soften your skin.",
        },
      },
      "saeed ghani": {
        lotion: {
          name: "saeed ghani moisturizing lotion",
          price: 500,
          src: "https://saeedghani.pk/cdn/shop/files/Aloe_Vera_Daily_Moisturizing_Lotion_9fc5feae-7cd3-443e-8ea6-dd04bb819f6c_1024x1024.webp?v=1792048620",
          description:
            "saeed ghani'S Moisturising Lotion is a light, non-greasy lotion that gives you silky smooth skin. Its unique formulation is enriched with vitamins that soften your skin.",
        },
        "face wash": {
          name: "saeed ghani face wash",
          price: 1500,
          src: "https://www.medoget.com/cdn/shop/files/Saeed_Ghani_Brightening_Nourishing_Rice_Face_Wash.png?v=1741459864&width=1000",
          description:
            "saeed ghani'S face wash is a light, non-greasy lotion that gives you silky smooth skin. Its unique formulation is enriched with vitamins that soften your skin.",
        },
        "vanishing cream": {
          name: "saeed ghani vanishing cream",
          price: 2500,
          src: "https://saeedghani.pk/cdn/shop/files/Anti_Aging_Retinol_Night_Cream_product_image_1_1024x1024.webp?v=1791792355",
          description:
            "saeed ghani'S vanishing cream is a light, non-greasy lotion that gives you silky smooth skin. Its unique formulation is enriched with vitamins that soften your skin.",
        },
      },
    },
    nailcare: {
      "Nail It by Masarrat Misbah": {
        "nail polish red": {
          name: "Nail It Red Elegance",
          price: 450,
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwF7yYfp7Nh9AOm_wg_U1ENmUo1jzvCbB50ACjScLkrGH6X2H_BTf4e2B3&s=10",
          description:
            " refers to a refined, sophisticated red nail aesthetic—spanning glossy solid reds, red French tips, cat-eye/chrome finishes, and delicate gold, silver, or floral accents.",
        },
        "nail hardener": {
          name: "Nail It Strengthener",
          price: 350,
          src: "https://www.salon-services.com/dw/image/v2/BBTX_PRD/on/demandware.static/-/Sites-sally-master-catalog/default/dw278a1db3/images/original/818482_0.jpg?sw=536&sh=536",
          description: "A nail strengthener is a nail treatment—typically a clear or tinted polish, serum, or oil—applied to natural nails to reinforce them and reduce breakage, splitting, and peeling. If you mean the specific product.",
        },
      },
      "ST London": {
        "gel top coat": {
          name: "ST London Gel Top Coat",
          price: 550,
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPOAVKzgztT1P3rrfDZBvJZ3CWK30bW0JFVtev56O172b36ACarf9iRhiX&s=10",
          description:
            "a fast-drying nail top coat designed to give standard nail polish a high-gloss, gel-like finish at home.",
        },
        "cuticle oil": {
          name: "ST London Cuticle Oil",
          price: 300,
          src: "https://static.sweetcare.com/img/prd/488/v-638893886783931953/london-town-025588qt_01.webp",
          description: "ST London Nail Treatment ST094 Cuticle Softener and ST London Nail Treatment ST098 Triphasic Nail Oil.",
        },
      },
    },
    haircare: {
      pantene: {
        shampoo: {
          name: "Pantene Pro-V Shampoo",
          price: 450,
          src: "https://cdn.salla.sa/nGgdb/b5369c1b-6fd2-42ae-947d-8ec4453be074-1000x1000-n8UE35mrNlfgYwy3qZLkwrmAQtPAt1YhcSWA5a9L.jpg",
          description:
            "a nutrient-infused hair care line formulated with Pro-Vitamin B5 and strengthening ingredients to cleanse hair, remove buildup, and target specific concerns like frizz, dryness, breakage, or flat hair.",
        },
        conditioner: {
          name: "Pantene Pro-V Conditioner",
          price: 450,
          src: "https://www.caretobeauty.com/media/catalog/product/p/a/pantene-pro-v-active-nutri-plex-hair-glowtox-conditioner-275ml-1.jpg",
          description:
            "is a daily hair conditioning line formulated with Pro-V nutrients (including Pro-Vitamin B5 / panthenol) and conditioning agents to detangle, soften, and protect hair against styling and environmental damage.",
        },
        "hair serum": {
          name: "Pantene Hair Serum",
          price: 600,
          src: "https://www.ameena.pk/cdn/shop/files/71Wjdujw2PL._SL1500.jpg?v=1745957974",
          description: "Pantene offers several leave-in hair serums including scalp formulas for thinning hair and smoothing serums for split ends and frizz designed to treat roots or strands without rinsing.",
        },
      },
      dove: {
        shampoo: {
          name: "Dove Intense Repair Shampoo",
          price: 500,
          src: "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/dve/dve08053/y/14.jpg",
          description: "a cleansing hair care formula designed to repair visible surface damage and nourish dry, brittle, or heat- and color-treated hair.",
        },
        conditioner: {
          name: "Dove Intense Repair Conditioner",
          price: 500,
          src: "https://m.media-amazon.com/images/I/41M40ZVbl4L._AC_SX679_.jpg",
          description: "a daily hair conditioner formulated for dry, damaged, or heat- and styling-stressed hair to smooth strands, aid detangling, and strengthen hair against breakage.",
        },
      },
    },
    makeup: {
      maybelline: {
        foundation: {
          name: "Maybelline Fit Me Foundation",
          price: 1200,
          src: "https://www.maybelline.co.uk/-/media/project/loreal/brand-sites/mny/emea/uk/products/face/foundation/fit-me-matte-poreless-foundation/fair-porcelain/98ec7c9e7cacb408d8b48f0e67fae16145360c0e.jpg?rev=3ba5bc43764740c483eed5c12f283775&cx=0&cy=0&cw=600&ch=902&hash=C6E54CC92770E04871F9BDFC0019A0EE",
          description:
            "a lightweight, oil-free liquid foundation designed for normal to oily skin that gives medium, buildable coverage with a natural matte finish.",
        },
        lipstick: {
          name: "Maybelline Superstay Lipstick",
          price: 850,
          src: "https://www.caretobeauty.com/media/catalog/product/m/a/maybelline-superstay-vinil-ink-liquid-lipstick-15-peachy.jpg",
          description: "a long-wear makeup collection known for high pigment, smudge- and transfer-resistant formulas, and extended wear times ranging from 12 to 24 hours depending on the version.",
        },
        mascara: {
          name: "Maybelline Lash Sensational Mascara",
          price: 950,
          src: "https://www.maybelline.com/-/media/project/loreal/brand-sites/mny/americas/us/eye-makeup/mascara/lash-sensational-washable-mascara/maybelline-mascara-lash-sensational-blackest-black-041554420616-o.jpg",
          description: "a drugstore mascara designed to create a fanned-out look with added length and volume without heavy clumping.",
        },
      },
      loreal: {
        concealer: {
          name: "L'Oreal Infallible Concealer",
          price: 750,
          src: "https://www.caretobeauty.com/cdn-cgi/image/width=1600,height=1600,f=auto/media/catalog/product//l/-/l-oreal-paris-infallible-24h-more-than-concealer-329-warm-dore-11ml_1.jpg",
          description:
            "a high-pigment, full-coverage, waterproof liquid concealer designed for up to 24 hours of wear with a matte finish.",
        },
        eyeliner: {
          name: "L'Oreal Matte Signature Eyeliner",
          price: 650,
          src: "https://media.naheed.pk/catalog/product/cache/5b60342678483054dc65fbcc09a9248e/i/u/iu1184053-1.jpg",
          description: "a waterproof, smudge-resistant liquid eyeliner designed to deliver a vivid matte finish with precise application.",
        },
      },
    },
  },
  electronicItems: {
    mobiles: {
      samsung: {
        "galaxy a14": {
          name: "Samsung Galaxy A14",
          price: 45000,
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcYKkwkdWzbWlg8gjj_iilBUi-B79YrCTVpxyEOTUl8fwkdfzonYQnoYv6&s=10",
          description: "budget Android smartphone released in March 2023, available in both 4G LTE and 5G variants with a 6.6-inch Full HD+ display, a 5,000 mAh battery, and a 50 MP main rear camera.",
        },
        "galaxy s23": {
          name: "Samsung Galaxy S23",
          price: 180000,
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQC3XYmxwnKwc92W_JbsBP_JPs6I6uuOaBXJemH10KZQ&s=10",
          description:
            "compact flagship Android smartphone released by Samsung in February 2023, combining a 6.1-inch 120Hz Dynamic AMOLED 2X display, a Snapdragon 8 Gen 2 for Galaxy processor, and a triple rear camera system in a lightweight 168g body.",
        },
      },
      iphone: {
        "iphone 14": {
          name: "Apple iPhone 14",
          price: 220000,
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT37Q7vODbfBkQXySqbkkRw5DXjS1XqN-Ai5aFkWbU3AIRw2TqzGEzxbJQ&s=10",
          description: "6.1-inch smartphone released by Apple in September 2022, featuring an A15 Bionic chip, a dual 12MP camera system, and an IP68-rated aluminum-and-glass build.",
        },
        "iphone 13": {
          name: "Apple iPhone 13",
          price: 170000,
          src: "https://m.media-amazon.com/images/I/7199VOAdkRL._AC_UF894,1000_QL80_.jpg",
          description: "6.1-inch smartphone released by Apple in September 2021, featuring an A15 Bionic chip, a dual 12MP rear camera system with sensor-shift optical image stabilization, and a Super Retina XDR OLED display.",
        },
      },
    },
    laptops: {
      dell: {
        "xps 15": {
          name: "Dell XPS 15",
          price: 250000,
          src: "https://www.techadvisor.com/wp-content/uploads/2022/06/dell-xps-15-9560-review-main.jpg?quality=50&strip=all&w=1024",
          description: "a premium 15.6-inch Windows laptop line designed for creators, developers, and power users who want strong performance in a slim, portable chassis.",
        },
        "inspiron 15": {
          name: "Dell Inspiron 15",
          price: 120000,
          src: "https://static.webx.pk/files/83855/Images/dell-inspiron-15-3000-intel-core-i5-11th-gen-8gb-ram-1tb-15.-83855-2598291-150526102650026.webp",
          description: "a mainstream 15.6-inch laptop line from Dell built for students, home users, and everyday office productivity.",
        },
      },
      hp: {
        "spectre x360": {
          name: "HP Spectre x360",
          price: 200000,
          src: "https://images.priceoye.pk/hp-spectre-14-ef2051tu-x360-13th-gen-1355u-pakistan-priceoye-etv0h.jpeg",
          description:
            "a line of premium convertible 2-in-1 laptops featuring a 360-degree hinge that lets you switch between laptop, tablet, tent, and stand modes.",
        },
        "pavilion 15": {
          name: "HP Pavilion 15",
          price: 110000,
          src: "https://www.asifcomputers.com/wp-content/uploads/2022/03/hp-pavilion-15-16-01-min.jpg",
          description: "a mainstream 15.6-inch consumer laptop line designed for everyday productivity, schoolwork, media streaming, and light-to-moderate multitasking.",
        },
      },
    },
    audio: {
      sony: {
        wh1000xm5: {
          name: "Sony WH-1000XM5",
          price: 55000,
          src: "https://images.priceoye.pk/sony-wh-1000xm5-wireless-anc-headphones-pakistan-priceoye-0qaxq-500x500.webp",
          description: "over-ear wireless noise-cancelling headphones featuring an eight-microphone array, dual processors, 30mm carbon fiber composite drivers, and up to 30 hours of battery life with active noise cancellation enabled.",
        },
        wf1000xm4: {
          name: "Sony WF-1000XM4",
          price: 40000,
          src: "https://images.priceoye.pk/sony-wf-1000xm4-pakistan-priceoye-da9v2-500x500.webp",
          description:
            "truly wireless active noise-canceling (ANC) earbuds powered by Sony's Integrated Processor V1 and 6 mm drivers.",
        },
      },
      apple: {
        "airpods pro 2": {
          name: "Apple AirPods Pro 2",
          price: 65000,
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-0BOjWikzeQBMbDg0tqMimqfx4csBCoEDh3CpPXLpDZw3i9aZu9sUxpE&s=10",
          description:         

            "wireless in-ear earbuds powered by Apple's H2 chip. They combine upgraded Active Noise Cancellation, Personalized Spatial Audio with dynamic head tracking, touch volume controls on the stems, and a charging case with Find My tracking.",
        },
      },
    },
  },
acessories: {
    watches: {
      casio: {
        "g shock": {
          name: "Casio G-Shock",
          price: 12000,
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9ADXqrahSCn8afg1geq_9TjmeSsWHeOUknp7iCyMNlV-zFhWVE3V_mDc&s=10",
          description: "a line of shock-resistant watches created by Casio engineer Kikuo Ibe in 1983 (starting with the DW-5000C) to withstand extreme impact, vibration, and harsh environments.",
        },
        vintage: {
          name: "Casio Vintage Digital",
          price: 4500,
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSH1IH4BjWvUJKKdu3klH5S6HJL0-J9NM08vM70ukorYXskUyifQmTn6QY&s=10",
          description: "contemporary timepieces inspired by 1970s and 1980s digital designs, pairing retro LCD displays with lightweight, everyday functionality.",
        },
      },
      fossil: {
        chronograph: {
          name: "Fossil Chronograph",
          price: 18000,
          src: "https://dreamspakistan.com/cdn/shop/products/FS5068-1.jpg?v=1756380078",
          description: "combines classic mid-century modern design with stopwatch functionality, typically featuring a multi-subdial layout, side pushers, and quartz movements.",
        },
      },
    },
    bags: {
      backpacks: {
        "school backpack": {
          name: "Casual School Backpack",
          price: 2000,
          src: "https://img.drz.lazcdn.com/static/pk/p/9833e9a05f8482fd8bb16a273cb60434.jpg_960x960q80.jpg_.webp",
          description: "a lightweight, everyday daypack designed for students to carry books, notebooks, a laptop, and daily essentials comfortably between classes and casual outings.",
        },
        "laptop backpack": {
          name: "Laptop Backpack",
          price: 3500,
          src: "https://aodour.pk/cdn/shop/files/162fdd53-1ac3-498d-ade5-d11dd640b245.png?v=1786084271&width=2048",
          description:
            "a bag worn on the back with a dedicated, padded compartment designed to safely carry and protect a laptop along with daily essentials like chargers, cables, notebooks, and accessories.",
        },
      },
      handbags: {
        "tote bag": {
          name: "Women's Tote Bag",
          price: 2500,
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROPMQKlVN5dTliKu33iFZ7KNvmZ7nlLi-rdk2aPiPQEaY5SPTu3nrwn-E&s=10",
          description: "a spacious, versatile bag with two parallel handles designed to carry everyday essentials—such as a laptop, books, pouches, or groceries—by hand or over the shoulder.",
        },
        crossbody: {
          name: "Crossbody Bag",
          price: 1800,
          src: "https://astore.pk/cdn/shop/files/6_356523d3-c3f6-4b98-be4f-4211dd0db1e1.png?v=1791926408&width=1445",
          description: " a bag carried with a long strap worn diagonally across the torso—over one shoulder and down to the opposite hip—so your hands stay free and the bag sits securely close to your body.",
        },
      },
    },
    jewelry: {
      earrings: {
        studs: {
          name: "Crystal Stud Earrings",
          price: 800,
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlSEwYXrO5wuF1X6Hmsui_1UgLt19dsg3gNZDyGBvFR5bcVZiSTJrjsFc&s=10",
          description: "compact, non-dangling earrings set directly against the earlobe or piercing site, featuring faceted or smooth crystals that reflect light for subtle or statement shine.",
        },
        hoops: {
          name: "Gold Hoop Earrings",
          price: 1200,
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTX4LEsIRQzqzFRHrXFgfXBBHOMXWwKrxDqThu2rgUoyJ0VPrBjquLCE9Rb&s=10",
          description: "circular or semi-circular metal loops that pass through a pierced earlobe.",
        },
      },
      necklaces: {
        pendant: {
          name: "Silver Pendant Necklace",
          price: 1500,
          src: "https://static.markaz.app/pakistan/products/1257-40-660925-product-2.webp",
          description: " consists of a decorative silver charm or ornament (the pendant) suspended from a chain worn around the neck, typically connected via a loop called a bail.",
        },
       
      },
    },
  },
};
var allCards = document.getElementById("allCards");
for (var products in allProducts) {
  
  for (var categories in allProducts[products]) {
   
    for (var brands in allProducts[products][categories]) {
     
      for (var items in allProducts[products][categories][brands]) {
       
        allCards.innerHTML += `
                <div class="col">
          <div class="card h-100">
            <img src="${allProducts[products][categories][brands][items].src}" class="card-img-top" alt="..." />
            <div class="card-body">
              <h5 class="card-title">${allProducts[products][categories][brands][items].name.toUpperCase()}</h5>
              <p class="card-text">
               ${allProducts[products][categories][brands][items].description}
              </p>
            </div>
            <div class="card-footer d-flex">
              <small class="text-danger  fw-bold">Price: ${allProducts[products][categories][brands][items].price}/-</small>
               <button class="btn btn-dark btn-sm ms-auto">
        Add to Cart
    </button>
            </div>
          </div>
        </div>`;
      }
    }
  }
}



var productMenu = document.getElementById("productMenu");
var categoryMenu = document.getElementById("categoryMenu");
for (var products in allProducts) {
  // console.log(products);
  productMenu.innerHTML += `
    <option value="${products}">${products}</option>
    `;
}
function productChange() {
  sidebar.style.display="none"
  categoryMenu.innerHTML = `<option  value="">Select Category</option>`;
  allCards.innerHTML=""
  
  for (var categories in allProducts[productMenu.value]) {
   
    categoryMenu.innerHTML += `<option  value="${categories}">${categories}</option>`;
    for(var brands in allProducts[productMenu.value][categories]){
      
      for(var items in allProducts[productMenu.value][categories][brands]){
       
        var itemDetails = allProducts[productMenu.value][categories][brands][items]
        allCards.innerHTML += `
                <div class="col">
          <div class="card h-100">
            <img src="${itemDetails.src}" class="card-img-top" alt="..." />
            <div class="card-body">
              <h5 class="card-title">${itemDetails.name.toUpperCase()}</h5>
              <p class="card-text">
               ${itemDetails.description}
              </p>
            </div>
            <div class="card-footer d-flex">
              <small class="text-danger  fw-bold">Price: ${itemDetails.price}/-</small>
               <button class="btn btn-dark btn-sm ms-auto">
        Add to Cart
    </button>
            </div>
          </div>
        </div>`;
      }
    }
  }
}
var sidebar = document.getElementById("sidebar")
function filterProduct(){
    sidebar.innerHTML=""
    sidebar.style.display="block";
    sidebar.classList.remove("sidebar")
    sidebar.classList.add("sidebar-sticky")
    allCards.innerHTML = ""
    // console.log(allProducts[productMenu.value][categoryMenu.value]);
    for(var brands in allProducts[productMenu.value][categoryMenu.value]){
        // console.log(allProducts[productMenu.value][categoryMenu.value][brands]);
        sidebar.innerHTML+=`<h5 onclick="filterBrands('${brands}')">${brands}</h5>`
        for(var items in allProducts[productMenu.value][categoryMenu.value][brands]){
          // console.log(allProducts[productMenu.value][categoryMenu.value][brands][items]);
          var itemDetails =  allProducts[productMenu.value][categoryMenu.value][brands][items]
          allCards.innerHTML += `
                <div class="col">
          <div class="card h-100">
            <img src="${itemDetails.src}" class="card-img-top" alt="..." />
            <div class="card-body">
              <h5 class="card-title">${itemDetails.name.toUpperCase()}</h5>
              <p class="card-text">
               ${itemDetails.description}
              </p>
            </div>
            <div class="card-footer d-flex">
              <small class="text-danger  fw-bold">Price: ${itemDetails.price}/-</small>
               <button class="btn btn-dark btn-sm ms-auto">
        Add to Cart
    </button>
            </div>
          </div>
        </div>`;
        }
    }
}
function filterBrands(brand){
    allCards.innerHTML=""
    for(var items in allProducts[productMenu.value][categoryMenu.value][brand]){
        
        var itemDetails=allProducts[productMenu.value][categoryMenu.value][brand][items]  
        allCards.innerHTML+=`
        <div class="col">
          <div class="card h-100">
            <img src="${itemDetails.src}" class="card-img-top" alt="..." />
            <div class="card-body">
              <h5 class="card-title">${itemDetails.name.toUpperCase()}</h5>
              <p class="card-text">
               ${itemDetails.description}
              </p>
            </div>
            <div class="card-footer d-flex">
              <small class="text-danger  fw-bold">Price: ${itemDetails.price}/-</small>
               <button class="btn btn-dark btn-sm ms-auto">
        Add to Cart
    </button>
            </div>
          </div>
        </div>`;
    }
  }