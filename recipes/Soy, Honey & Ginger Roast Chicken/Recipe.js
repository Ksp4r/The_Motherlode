const recipeData = {"title":"Soy, Honey & Ginger Roast Chicken","version":"3.0.0","type":"Main","meal":["Main"],"style":["Asian"],"diet":[],"hero":["Chicken Maryland"],"keyword":["Simple"]}

//Version 3.0.0






{let h = new header(`Soy, Honey & Ginger Roast Chicken`);
	h.add(`Here's the latest coop - a fresh-look chicken delight to please the cluckiest guest!`);
}

if(tagStyle[0] != ''){
	let i = new info('Style');
}

{let i = new info('Prep Time','2 hr 10 min');}

{let i = new info('Cook Time','1 hr');}

{let s = new serving('Yield', 4, 'Serves');}

{let i = new info('Derivative',`Taste.com.au`);}

{let i = new ingredient();
	i.add(1/3, ' cup soy sauce');
	i.add(0.25, ' cup honey');
	i.add(3, ' cm piece ginger','finely grated');
	i.add(2, ' cloves garlic','crushed');
	i.add(1, ' tsp sesame seeds');
	i.add(4, ' pieces chicken maryland','340g each');
	i.add('Baby Asian greens','to serve');
}

{let m = new method();
	m.add(`Combine the soy sauce, honey, ginger, garlic and sesame seeds in a glass or ceramic dish. Add the chicken and toss to coat. Cover and refrigerate for 2 hours, if time permits.`);
	m.add(`Preheat the oven to 180&deg;C. Arrange the chicken and marinade in a large baking dish.`);
	m.add(`Bake for 50 minutes - 1 hour, or until cooked through, turning halfway through. Serve with asian greens.`);
}

{let n = new nutrition();
	n.energy.cals = 712;
	n.protein.g = 36;
	n.fat.g = 16.5;
	n.sfat.g = 0.1;
	n.carbs.g = 20.6;
	n.sugar.g = 18.4;
	n.fibre.g = 0.2;
	n.Na.g = 3.8;
	n.Ca.mg = 330.2;
	n.Mg.mg = 12.9;
	n.K.mg = 537.7;
	n.Fe.mg = 6.5;
	n.P.mg = 35.4;
	n.vitA.ug = 16.3;
	n.vitC.mg = 1;
	n.show();
}


