const recipeData = {"title":"Keto Peanut Butter Chicken","version":"3.0.0","type":"Main","meal":["Main"],"style":["American"],"diet":["Keto"],"hero":["Chicken Thigh"],"keyword":["Fast","Simple"]}

//Version 3.0.0






{let h = new header(`Keto Peanut Butter Chicken`);
	h.add(`Peanut butter chicken is a dish that’s easy to make and incredibly delicious. Chicken chunks are cooked in a peanut butter sauce with coconut milk.`);
}

if(tagStyle[0] != ''){
	let i = new info('Style');
}

{let i = new info('Prep Time','10 min');}

{let i = new info('Cook Time','25 min');}

{let s = new serving('Yield', 4, 'Serves');}

{let i = new info('Derivative',`Divalicious Recipes`);}

{let i = new ingredient();
	i.add(678, 'g chicken thigh','or breast, cut in chunks');
	i.add(2, ' tbsp avocado/olive/coconut oil');
	i.add(2, ' cloves garlic', 'minced');
	i.add(1, ' small onion','finely chopped');
	i.add(1, ' tsp ground ginger');
	i.add(0.5, ' tsp ground turmeric');
	i.add(0.5, ' tsp black pepper');
	i.add(1, ' tbsp soy sauce');
	i.add(2, ' tbsp lime juice');
	i.add(113, 'g canned coconut milk');
	i.add(4, ' tbsp unsweetened peanut butter');
	i.add('Salt and pepper','extra, for chicken');
}
{let i = new ingredient('To Serve:');
	i.add('Chopped peanuts');
	i.add('Fresh Coriander','roughly chopped');
}

{let m = new method();
	m.add(`Season the chicken with salt and pepper.`);
	m.add(`Heat the oil in a large skillet or pan over medium-high heat and add the chicken and onion. Suaté until the chicken is cooked through.`);
	m.add(`Add the minced garlic, spices and lime juice and cook for 1 minute.`);
	m.add(`Add the peanut butter and cnoconut milk and simmer over medium heat for 5 - 10 minutes until the sauce has thickened, stirring occasionally to prevent the chicken sticking. <note-ref>If the sauce becomes too thick, add more coconut milk.</note-ref>`);
	m.add(`Serve and enjoy!`);
}

{let n = new nutrition();
	n.energy.cals = 423;
	n.carbs.g = 8;
	n.protein.g = 41;
	n.fat.g = 26;
	n.fibre.g = 1;
	n.show();
}


