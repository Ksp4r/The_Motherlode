const recipeData = {"title":"Vegetable Tagine","version":"3.0.0","type":"Main","meal":["Main"],"style":["Middle Eastern","Moroccan"],"diet":["Vegetarian","Keto"],"hero":[],"keyword":[]}

//Version 3.0.0






{let h = new header(`Vegetable Tagine`);
	h.add(`A vegetarian Moroccan stew loaded with heady and warm spices, filled with tender vegetables. Make this with any veg you have – just don't skimp on the spices!!`);
	h.add(`Pan-roasting each vegetable to get a bit of colour on them before simmering is worth the effort to get the most flavour out of the vegetables. Because colour = flavour!`);
}

if(tagStyle[0] != ''){
	let i = new info('Style');
}

{let i = new info('Prep Time','30 min');}

{let i = new info('Cook Time','1 hr');}

{let s = new serving('Yield', 8, 'Serves');}

{let i = new info('Derivative',`RecipeTin Eats`);}

{let i = new ingredient('Tagine Spice Mix:');
	i.add(1, ' tbsp cardamom powder');
	i.add(1, ' tbsp coriander powder');
	i.add(1, ' tbsp cumin powder');
	i.add(1.5, ' tsp ground fennel seeds');
	i.add(1, ' tsp cayenne','omit for non-spicy');
	i.add(2, ' tsp tumeric');
	i.add(0.25, ' tsp ground cloves');
	i.add(0.25, ' tsp ground ginger');
}

{let i = new ingredient('Tagine <note-ref>(Note 1)</note-ref>');
	i.add(5, ' tbsp olive oil');
	i.add(0.5, ' red onion','sliced, sub any other onion');
	i.add(1, ' clove garlic','finely minced');
	i.add(800, 'g butternut pumpkin','peeled, cubed 2.5cm');
	i.add(1, ' small eggplant','cubed 2.5cm');
	i.add(0.5, ' head cauliflower','cut into bite sized florets');
	i.add(1, ' red / yellow capsicum','cut 2.5cm pieces');
	i.add(2, ' tomatoes','seeds removed, diced 1cm');
	i.add(850, 'ml water');
	i.add(2, ' tsp salt');
	i.add(0.5, ' tsp black pepper');
	i.add(400, 'g canned chickpeas','drained');
	i.add(200, 'g green beans','cut 3.5cm pieces');
	i.add(1, ' lemon','zested');
	i.add(2, ' tbsp lemon juice');
}

{let i = new ingredient('To Garnish');
	i.add(0.5, ' cup slivered almonds','toasted');
	i.add(0.25, ' cup coriander','roughly chopped');
	i.add('Plain yoghurt');
	i.add('Pinch of paprika or cayenne pepper');
}

{let m = new method();
	m.add(`Combine the ingredients for the tagine spice. Preheat the oven to 180&deg;C.`);
	m.add(`Heat ${measure(1, 'i')} tbsp of oil in a large, heavy-based pot over medium heat. Add the garlic and onion and cook until the onion is wilted, <note-ref>1 ${frac(1,2)} minutes,</note-ref> then remove to a lerge bowl. <note-ref>Scrape out any remaining garlic from the pan so they don't burn.</note-ref>`);
	m.add(`Add the pumpkin and cook, stirring, for 3 minutes or until lightly golden on most sides. Remove to the same bowl.`);
	m.add(`Add ${measure(2, 'i')} tbsp of oil and cook the eggplant for 3 minutes until tinged with gold on most sides. Remove to the same bowl.`);
	m.add(`Add ${measure(1, 'i')} tbsp of oil if the pot is looking dry. Add the capsicum and cauliflower and cook for 2 minutes until the cauliflower is a bit golden on the edges. Remove to the same bowl.`);
	m.add(`Add the tomato and cook for 1 minute, then add the spice mix and stir for 1 minute further.`);
	m.add(`Add all the vegetables back to the pot. Add the water, <note-ref>it should just about cover the vegetables,</note-ref> salt and pepper and stir. Bring to a simmer on the stove, then transfer to the oven for 30 minutes. <note-ref> Alternately, simmer on low, stirring gently so the vegetables don't break down too much.</note-ref>`);
	m.add(`Remove from the oven and add the beans and chickpeas. Simmer for 15 minutes, uncovered, on medium-low to cook the beans and reduce the sauce.`);
	m.add(`Stir through the lemon juice and zest. <note-ref>The idea here is that the butternut and cauliflower break down a bit to slightly thicken the sauce. It also gets thicker if left overnight.</note-ref>`);
	m.add(`For a traditional experience, serve over couscous. Otherwise, try white, brown or basmati rice or quinoa. Or serve just as is like a chunky stew.`);
		m.sub(`For a low-carb option try ${lnk('Cauliflower Rice')}.`);
}

{let n = new notes();
	n.add(`<strong>Vegetables:</strong> You can really use any vegetables you want in this recipe. it's intended that most of the vegetables are cooked until quite tender. Only the green beans are added later to preserve some of the green colour.`);
	n.add(`<strong>To add meat:</strong> I'd use a couple of tsp of the spice mix on bite size chicken thighs with oil, salt and pepper. `);
		n.write(`Sear before the tomato, once browned outside but still raw inside, add the tomato and proceed with the recipe.`);
	n.add(`Keeps for 5 days in the fridge and gets thicker and chunkier. a spritz of lemon juice will help lift it, the longer you keep it.`);
		n.write(`Will also keep for up to 3 months frozen. Thaw overnight in the fridge before reheating. Excessive stirring on the stove can make the vegetables break down too much.`);
}

{let n = new nutrition();
	n.energy.cals = 200;
	n.carbs.g = 26;
	n.protein.g = 5;
	n.fat.g = 10;
	n.sfat.g = 1;
	n.Na.mg = 708;
	n.K.mg = 780;
	n.fibre.g = 8;
	n.sugar.g = 7;
	n.vitA.IU = 8994;
	n.vitC.mg = 64;
	n.Ca.mg = 98;
	n.Fe.mg = 3;
	n.show();
}


