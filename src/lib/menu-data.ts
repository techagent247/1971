// Menu from The 1971 live ordering system (api.the1971.co.uk), October 2026.
import type { MenuItem } from "./restaurant";

export const menuCategoryData: string[] = ["Starters", "Indo Bengal Starters", "From The Agun", "House Specialties", "Balti Specialties", "Chicken or Lamb Dishes", "Signature Dishes", "Biryani", "Vegetable Main Dish", "Vegetable Side Dishes", "Rice", "SUNDRIES"];

export const menuItemData: MenuItem[] = [
{
"id": "starters-0",
"name": "Papdum",
"description": "",
"category": "Starters",
"price": "£1.00"
},
{
"id": "starters-1",
"name": "Masala Papadum",
"description": "",
"category": "Starters",
"price": "£1.00"
},
{
"id": "starters-2",
"name": "Mint Sauce",
"description": "",
"category": "Starters",
"price": "£1.00"
},
{
"id": "starters-3",
"name": "Mango Chutney",
"description": "",
"category": "Starters",
"price": "£1.00"
},
{
"id": "starters-4",
"name": "Mixed Pickle",
"description": "",
"category": "Starters",
"price": "£1.00"
},
{
"id": "starters-5",
"name": "Onion Salad",
"description": "",
"category": "Starters",
"price": "£1.00"
},
{
"id": "starters-6",
"name": "Salmon Baga",
"description": "Salmon fillet marinated in spice & cooked in the tandoori oven",
"category": "Starters",
"price": "£8.00"
},
{
"id": "starters-7",
"name": "Chicken Tikka",
"description": "Pieces of chicken cooked in the tandoori oven",
"category": "Starters",
"price": "£7.00"
},
{
"id": "starters-8",
"name": "Lamb Tikka",
"description": "Pieces of  lamb cooked in the tandoori oven",
"category": "Starters",
"price": "£7.00"
},
{
"id": "starters-9",
"name": "Lamb Chops",
"description": "Marinated in yoghurt with delicate herbs and spices barbecued by the tandoori clay oven",
"category": "Starters",
"price": "£9.00"
},
{
"id": "starters-10",
"name": "Sheek Kebab",
"description": "Minced lamb poignantly spiced medium hot",
"category": "Starters",
"price": "£6.00",
"spicyLevel": 2
},
{
"id": "starters-11",
"name": "King Prawn Puri",
"description": "Fried un-leavened bread topped with king prawns and cooked",
"category": "Starters",
"price": "£8.00"
},
{
"id": "starters-12",
"name": "Onion Bhajee",
"description": "Sliced onion mixed with egg and sealed herbs deep fried to perfection",
"category": "Starters",
"price": "£5.00"
},
{
"id": "starters-13",
"name": "Shingara",
"description": "Crispy pastry filled with lightly spiced vegetables",
"category": "Starters",
"price": "£5.00",
"dietary": [
"vegetarian"
]
},
{
"id": "starters-14",
"name": "Classic Meat Samosas",
"description": "Samosas generously stuffed with potatoes peas & minced",
"category": "Starters",
"price": "£5.00"
},
{
"id": "starters-15",
"name": "Samosa Chat",
"description": "Punjabi vegetable samosas served with spiced chick peas potato and splashed with cool yoghurt and tamarind chutney",
"category": "Starters",
"price": "£7.00",
"dietary": [
"vegetarian"
]
},
{
"id": "starters-16",
"name": "Dahi Puri",
"description": "Boiled chopped potato on top of tamarind chutney & green chutney.",
"category": "Starters",
"price": "£5.00"
},
{
"id": "starters-17",
"name": "Pani Puri",
"description": "",
"category": "Starters",
"price": "£5.00"
},
{
"id": "indo-bengal-starters-0",
"name": "Spicy Chili Chicken",
"description": "Calicut style indo chinese chilli chicken with onion and peppers in soya sauces",
"category": "Indo Bengal Starters",
"price": "£8.00",
"spicyLevel": 2
},
{
"id": "indo-bengal-starters-1",
"name": "Chilli Paneer",
"description": "Buttered cottage cheese tossed with onions papers in home made sweet chilli sauces",
"category": "Indo Bengal Starters",
"price": "£8.00",
"dietary": [
"vegetarian"
],
"spicyLevel": 2
},
{
"id": "indo-bengal-starters-2",
"name": "Chatpata Wings",
"description": "Home made chef special sauces cooked with soya sauces",
"category": "Indo Bengal Starters",
"price": "£8.00"
},
{
"id": "indo-bengal-starters-3",
"name": "Honey Wings",
"description": "Sweet with honey very favourite and popular",
"category": "Indo Bengal Starters",
"price": "£8.00"
},
{
"id": "from-the-agun-0",
"name": "TANDOORI CHICKEN (Half)",
"description": "Spring chicken on the bone marinated with yogurt herbs & spices cooked in a tandoori oven",
"category": "From The Agun",
"price": "£11.00"
},
{
"id": "from-the-agun-1",
"name": "Chicken Tikka",
"description": "Chicken Marinated and barbecue in a clay oven",
"category": "From The Agun",
"price": "£11.00"
},
{
"id": "from-the-agun-2",
"name": "Lamb Tikka",
"description": "Lamb Marinated and barbecue in a clay oven",
"category": "From The Agun",
"price": "£12.00"
},
{
"id": "from-the-agun-3",
"name": "Chicken Shashlik",
"description": "Chicken with onions green peppers and tomato cooked in the tandoori",
"category": "From The Agun",
"price": "£12.00"
},
{
"id": "from-the-agun-4",
"name": "Lamb Shashlik",
"description": "Lamb with onions green peppers and tomato cooked in the tandoori",
"category": "From The Agun",
"price": "£13.00"
},
{
"id": "from-the-agun-5",
"name": "Tandoori Mixed Grill",
"description": "Tandoori chicken tikka lamb tikka sheek kebab and lamb chop",
"category": "From The Agun",
"price": "£16.00"
},
{
"id": "from-the-agun-6",
"name": "Tandoori Lamb Chops",
"description": "Marinated in yoghurt with delicate herbs barbecue by the tandoori oven",
"category": "From The Agun",
"price": "£16.00"
},
{
"id": "from-the-agun-7",
"name": "Salmon Tikka",
"description": "Cubes of salmon Marinated with medium spices cooked in clay oven",
"category": "From The Agun",
"price": "£15.00"
},
{
"id": "from-the-agun-8",
"name": "Jhinga Shimla Mirch",
"description": "Grilled king prawn marinated with puréed smoked red papers & ground spices",
"category": "From The Agun",
"price": "£15.00"
},
{
"id": "from-the-agun-9",
"name": "Paneer Tikka",
"description": "Home-made Indian cheese cooked in the tandoori",
"category": "From The Agun",
"price": "£12.00",
"dietary": [
"vegetarian"
]
},
{
"id": "house-specialties-0",
"name": "Chicken Tikka Masala",
"description": "Chicken barbecue in tandoori oven and immersed in a tomato-flavoured sauce",
"category": "House Specialties",
"price": "£14.00",
"spicyLevel": 1
},
{
"id": "house-specialties-1",
"name": "Lamb Tikka Masala",
"description": "Lamb barbecue in tandoori oven and immersed in a tomato flavoured sauce",
"category": "House Specialties",
"price": "£15.00",
"spicyLevel": 1
},
{
"id": "house-specialties-2",
"name": "Chicken Achari",
"description": "Chicken cooked in a rich flavour tomato puri spiced with ginger coriander pickle & herbs",
"category": "House Specialties",
"price": "£14.00"
},
{
"id": "house-specialties-3",
"name": "Lamb Achari",
"description": "Lamb cooked in a rich flavour tomato puri spiced with ginger coriander pickle & herbs",
"category": "House Specialties",
"price": "£15.00"
},
{
"id": "house-specialties-4",
"name": "Green Mossala Chicken",
"description": "Spicy diced chicken cooked fresh green chilli coriander & green papers",
"category": "House Specialties",
"price": "£14.00",
"spicyLevel": 2
},
{
"id": "house-specialties-5",
"name": "Lamb Mezbaani",
"description": "Cooked with potato green pepper green chilli onion ginger garlic lightly hot",
"category": "House Specialties",
"price": "£15.00",
"spicyLevel": 2
},
{
"id": "house-specialties-6",
"name": "Tandoori Garlic Chicken",
"description": "Clay oven roasted breast of chicken cooked with medium spices & fresh garlic",
"category": "House Specialties",
"price": "£15.00"
},
{
"id": "balti-specialties-0",
"name": "Balti King Prawn Jalfrezi",
"description": "Tandoori king prawns cooked with balti sauce with Jalfrezi recipe improved with naga chilli sauce fairly hot",
"category": "Balti Specialties",
"price": "£16.00",
"spicyLevel": 3
},
{
"id": "balti-specialties-1",
"name": "Balti Jalfrezi Chicken Tikka",
"description": "Chicken tikka cooked in our own special balti sauce jalfrezi style with a hint of naga chilli flavour, needless",
"category": "Balti Specialties",
"price": "£14.00",
"spicyLevel": 3
},
{
"id": "balti-specialties-2",
"name": "Balti Jalfrezi Lamb Tikka",
"description": "Lamb tikka cooked in our own special balti sauce jalfrezi style with a hint of naga chilli flavour, needless",
"category": "Balti Specialties",
"price": "£15.00",
"spicyLevel": 3
},
{
"id": "balti-specialties-3",
"name": "Balti Peri Peri Chicken",
"description": "Chicken grilled then cooked in medium balti sauce with chef special peri peri sauce",
"category": "Balti Specialties",
"price": "£15.00",
"spicyLevel": 1
},
{
"id": "balti-specialties-4",
"name": "Seven Chilli Chicken",
"description": "Cooked with naga & mixture of roasted chilies very hot dish",
"category": "Balti Specialties",
"price": "£16.00",
"spicyLevel": 3
},
{
"id": "chicken-or-lamb-dishes-0",
"name": "Chicken Korai",
"description": "Diced chicken cooked in curry sauce delicately flavored with herbs & spices",
"category": "Chicken or Lamb Dishes",
"price": "£12.00"
},
{
"id": "chicken-or-lamb-dishes-1",
"name": "Lamb Korai",
"description": "Diced lamb cooked in curry sauce delicately flavored with herbs & spices",
"category": "Chicken or Lamb Dishes",
"price": "£13.00"
},
{
"id": "chicken-or-lamb-dishes-2",
"name": "Chicken Dansak",
"description": "Chicken cooked with lentils sweet & sour hot.",
"category": "Chicken or Lamb Dishes",
"price": "£12.00",
"spicyLevel": 2
},
{
"id": "chicken-or-lamb-dishes-3",
"name": "Lamb Dansak",
"description": "Lamb cooked with lentils sweet & sour hot",
"category": "Chicken or Lamb Dishes",
"price": "£13.00",
"spicyLevel": 2
},
{
"id": "chicken-or-lamb-dishes-4",
"name": "Chicken Bhuna",
"description": "Chicken cooked with thick sauce medium spiced",
"category": "Chicken or Lamb Dishes",
"price": "£12.00",
"spicyLevel": 1
},
{
"id": "chicken-or-lamb-dishes-5",
"name": "Lamb Bhuna",
"description": "Lamb cooked with thick sauce medium spiced.",
"category": "Chicken or Lamb Dishes",
"price": "£13.00",
"spicyLevel": 1
},
{
"id": "chicken-or-lamb-dishes-6",
"name": "Sag Chicken",
"description": "Chicken cooked with fresh spinach and fresh garlic",
"category": "Chicken or Lamb Dishes",
"price": "£13.00"
},
{
"id": "chicken-or-lamb-dishes-7",
"name": "Sag Lamb",
"description": "Lamb cooked with fresh spinach and fresh garlic.",
"category": "Chicken or Lamb Dishes",
"price": "£14.00"
},
{
"id": "chicken-or-lamb-dishes-8",
"name": "Chicken Korma",
"description": "CHICKEN KORMA\nChicken cooked with mild creamy sauce very popper dish.",
"category": "Chicken or Lamb Dishes",
"price": "£13.00"
},
{
"id": "chicken-or-lamb-dishes-9",
"name": "Lamb Korma",
"description": "Lamb cooked with mild creamy sauce very popper dish",
"category": "Chicken or Lamb Dishes",
"price": "£14.00"
},
{
"id": "chicken-or-lamb-dishes-10",
"name": "Chicken Rogan",
"description": "Chicken cooked with fresh tomatoes & herbs",
"category": "Chicken or Lamb Dishes",
"price": "£12.00",
"spicyLevel": 1
},
{
"id": "chicken-or-lamb-dishes-11",
"name": "Lamb Rogan",
"description": "Chicken or lamb cooked with fresh tomatoes & herbs",
"category": "Chicken or Lamb Dishes",
"price": "£13.00",
"spicyLevel": 1
},
{
"id": "signature-dishes-0",
"name": "1971 Special (Chicken Only)",
"description": "Fresh spring chicken with pepper onion cooked with chef's own special sauce Medium to hot.",
"category": "Signature Dishes",
"price": "£15.00",
"spicyLevel": 2
},
{
"id": "signature-dishes-1",
"name": "1971 Baburchi Bhuna Chicken",
"description": "Chicken with peppers onion tomato cooked in tandoori with chef's special sauce",
"category": "Signature Dishes",
"price": "£16.00",
"spicyLevel": 1
},
{
"id": "signature-dishes-2",
"name": "1971 Baburchi Bhuna Lamb",
"description": "Lamb with peppers onion tomato cooked in tandoori with chef's special sauce",
"category": "Signature Dishes",
"price": "£16.00",
"spicyLevel": 1
},
{
"id": "signature-dishes-3",
"name": "Gold Butter Chicken",
"description": "Chicken tikka simmered in  a rich cara melised creamy sauce with dried fenugreek leaves",
"category": "Signature Dishes",
"price": "£15.00"
},
{
"id": "biryani-0",
"name": "King Prawan Biryani",
"description": "Big prawn with aromatic rice served with tarka dall.",
"category": "Biryani",
"price": "£17.00",
"dietary": [
"vegetarian"
]
},
{
"id": "biryani-1",
"name": "Hyderabadi Dum Chicken Biryani",
"description": "Chicken cooked in a dum style served  with tarka dall",
"category": "Biryani",
"price": "£15.00"
},
{
"id": "biryani-2",
"name": "Hyderabadi Dum  Lamb Biryani",
"description": "Lamb cooked in a dum style served with tarka dall",
"category": "Biryani",
"price": "£15.00"
},
{
"id": "biryani-3",
"name": "Fresh Mixed Vegetable Biryani",
"description": "Mixed vegetables with rice served with tarka dall",
"category": "Biryani",
"price": "£12.00",
"dietary": [
"vegetarian"
]
},
{
"id": "vegetable-main-dish-0",
"name": "Tikka Paneer Jalfrezi",
"description": "Cheese cooked with green paper fresh chilli & onion",
"category": "Vegetable Main Dish",
"price": "£12.00",
"dietary": [
"vegetarian"
],
"spicyLevel": 2
},
{
"id": "vegetable-main-dish-1",
"name": "Tikka Paneer Masala",
"description": "Home made indian cheese cooked in tandoori oven with masala sauce",
"category": "Vegetable Main Dish",
"price": "£12.00",
"dietary": [
"vegetarian"
]
},
{
"id": "vegetable-main-dish-2",
"name": "Fresh Vegetable Jalfrezi",
"description": "Assorted mixed vegetable cooked with fresh chillis & special spices",
"category": "Vegetable Main Dish",
"price": "£11.00",
"dietary": [
"vegetarian"
],
"spicyLevel": 2
},
{
"id": "vegetable-main-dish-3",
"name": "Navratan Korma",
"description": "Navratna Korma is a rich, creamy, and flavourful dish that literally translates to nine-gem curry",
"category": "Vegetable Main Dish",
"price": "£13.00"
},
{
"id": "vegetable-side-dishes-0",
"name": "Sag Aloo",
"description": "Spinach with baby potatoes",
"category": "Vegetable Side Dishes",
"price": "£6.00",
"dietary": [
"vegetarian"
]
},
{
"id": "vegetable-side-dishes-1",
"name": "Bombay Aloo",
"description": "Fresh potatoes with special spices",
"category": "Vegetable Side Dishes",
"price": "£6.00",
"dietary": [
"vegetarian"
]
},
{
"id": "vegetable-side-dishes-2",
"name": "Mushroom Bhajee",
"description": "Fresh mushroom.",
"category": "Vegetable Side Dishes",
"price": "£6.00",
"dietary": [
"vegetarian"
]
},
{
"id": "vegetable-side-dishes-3",
"name": "Chana Masala",
"description": "Curried chickpeas cooked with herbs and spices",
"category": "Vegetable Side Dishes",
"price": "£6.00",
"dietary": [
"vegetarian"
]
},
{
"id": "vegetable-side-dishes-4",
"name": "Tarka Dall",
"description": "Lentils with fresh garlic",
"category": "Vegetable Side Dishes",
"price": "£6.00",
"dietary": [
"vegetarian"
]
},
{
"id": "vegetable-side-dishes-5",
"name": "Bhindi Bhajee",
"description": "Fresh okra with caramelised onions",
"category": "Vegetable Side Dishes",
"price": "£6.00"
},
{
"id": "vegetable-side-dishes-6",
"name": "Sag Ponir",
"description": "Fresh spinach and cheese",
"category": "Vegetable Side Dishes",
"price": "£6.00",
"dietary": [
"vegetarian"
]
},
{
"id": "vegetable-side-dishes-7",
"name": "Brinjal Bhajee",
"description": "Fresh aubergine",
"category": "Vegetable Side Dishes",
"price": "£6.00",
"dietary": [
"vegetarian"
]
},
{
"id": "vegetable-side-dishes-8",
"name": "Sag Dall",
"description": "Spinach with lentils and fresh garlic",
"category": "Vegetable Side Dishes",
"price": "£6.00",
"dietary": [
"vegetarian"
]
},
{
"id": "vegetable-side-dishes-9",
"name": "Cauliflower Bhajee",
"description": "Fresh cauliflower",
"category": "Vegetable Side Dishes",
"price": "£6.00"
},
{
"id": "rice-0",
"name": "Garlic Rice",
"description": "",
"category": "Rice",
"price": "£4.50"
},
{
"id": "rice-1",
"name": "Mushroom Rice",
"description": "",
"category": "Rice",
"price": "£4.50",
"dietary": [
"vegetarian"
]
},
{
"id": "rice-2",
"name": "Keema Rice",
"description": "",
"category": "Rice",
"price": "£4.50"
},
{
"id": "rice-3",
"name": "Egg Rice",
"description": "",
"category": "Rice",
"price": "£4.50"
},
{
"id": "rice-4",
"name": "Pilau Rice",
"description": "",
"category": "Rice",
"price": "£4.00"
},
{
"id": "rice-5",
"name": "Steam Rice",
"description": "",
"category": "Rice",
"price": "£4.00"
},
{
"id": "sundries-0",
"name": "Plain Nan",
"description": "",
"category": "SUNDRIES",
"price": "£3.00"
},
{
"id": "sundries-1",
"name": "Garlic Nan",
"description": "",
"category": "SUNDRIES",
"price": "£4.00"
},
{
"id": "sundries-2",
"name": "Keema Nan",
"description": "",
"category": "SUNDRIES",
"price": "£4.00"
},
{
"id": "sundries-3",
"name": "Peshwari Nan",
"description": "",
"category": "SUNDRIES",
"price": "£4.00"
},
{
"id": "sundries-4",
"name": "Cheese Nan",
"description": "",
"category": "SUNDRIES",
"price": "£4.00"
},
{
"id": "sundries-5",
"name": "Vegetable Paratha",
"description": "",
"category": "SUNDRIES",
"price": "£4.00",
"dietary": [
"vegetarian"
]
},
{
"id": "sundries-6",
"name": "Paratha",
"description": "",
"category": "SUNDRIES",
"price": "£3.00"
},
{
"id": "sundries-7",
"name": "Tandoori Roti",
"description": "",
"category": "SUNDRIES",
"price": "£3.00"
},
{
"id": "sundries-8",
"name": "Chapathi",
"description": "",
"category": "SUNDRIES",
"price": "£2.00"
},
{
"id": "sundries-9",
"name": "Chips",
"description": "",
"category": "SUNDRIES",
"price": "£4.00"
},
{
"id": "sundries-10",
"name": "Raitha",
"description": "",
"category": "SUNDRIES",
"price": "£4.00"
},
{
"id": "sundries-11",
"name": "Green Salad",
"description": "",
"category": "SUNDRIES",
"price": "£4.00"
}
];
