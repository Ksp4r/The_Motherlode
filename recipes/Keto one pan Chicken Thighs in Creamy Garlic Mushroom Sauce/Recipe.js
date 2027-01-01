const recipeData = {"title":"Keto one pan Chicken Thighs in Creamy Garlic Mushroom Sauce","version":"3.0.0","type":"Main","meal":["Main"],"style":["American"],"diet":["Keto","Gluten Free"],"hero":["Chicken Thigh"],"keyword":["All in One","Fast"]}

//Version 3.0.0






{let h = new header(`Keto one pan Chicken Thighs in Creamy Garlic Mushroom Sauce`);
	h.add(`One of my favorite one-pan recipes is this country-style boneless chicken thighs in creamy garlic mushroom sauce. It's cheap and easy to make on a budget. The recipe includes boneless, skinless chicken thighs, cream, herbs, mushrooms, and garlic cooked in just one pan.`);
}

{let i = new info('Style');}

{let i = new info('Prep Time','5 min');}

{let i = new info('Cook Time','20 min');}

{let s = new serving('Yield', 6, 'Serves');}

{let i = new info('Derivative',`My Keto Kitchen`);}

{let i = new ingredient('Chicken & Seasoning:');
	i.add(750, 'g chicken thigh fillets','boneless, skinless');
	i.add(0.5, ' tsp thyme','dried');
	i.add(0.5, ' tsp rosemary','dried');
	i.add(1, ' tsp garlic powder');
	i.add(1, ' tsp onion powder');
	i.add(1, ' tsp salt');
	i.add(0.5, ' tsp cracked pepper');
	i.add(4, ' tbsp olive oil');
i = new ingredient('Sauce:');
	i.add(30, 'g salted butter');
	i.add(4, ' cloves garlic','roughly chopped');
	i.add(250, 'g button mushrooms','sliced');
	i.add(1, ' cup chicken stock');
	i.add(1, ' cup thickened cream');
	i.add(0.5, ' cup parmesan cheese','shredded');
}

{let m = new method();
	m.add(`Pat down the chicken with a paper towel to remove moisture. Mix the rosemary, thyme, garlic powder, onion powder, sal and pepper and coat the chicken thighs on both sides. <note-ref>Press the seasoning into the thighs, don't rub. </note-ref>`);
	m.add(`Heat the olive oil in a large frying pan over high heat and cook the chicken in batches of 3 thighs each. <note-ref>The highest possible heat will get little bits of chicken charred for extra flavour.</note-ref> Once cooked on the outside, <note-ref>5 - 8 minutes each side,</note-ref> remove the chicken and set aside. <note-ref>The chicken will continue to cook in a later step.</note-ref>`);
	m.add(`Into the still hot pan, <note-ref>without cleaning, to add a charred flavour,</note-ref> add the butter and chopped garlic and sauté for 1 minute, stirring continuously, then add the mushrooms and cook until brown and slightly shrunk.`);
	m.add(`Add the chicken stock, leave on high heat for 30 seconds to lift the flavours off the pan, then reduce the heat to medium. Add the cream and stir through, followed by the parmesan cheese, and simmer on low, stirring constantly, until the parmesan is fully melted.`);
	m.add(`Return the chicken to the pan and simmer until hot and cooked through. Season with salt and pepper to taste, garnish with parsley or chives and serve.`);
}

{let n = new notes();
	n.add(`Charring the chicken on high heat and roughly chopping the garlic adds a woody, slightly burnt flavour that is not overwhelming but just right.`);
	n.add(`The chicken is cooked when the internal temperature reaches 74&deg;C and is no longer pink in the center.`);
	n.add(`For a thicker sauce, halve the ammount of chicken stock and replace it with the same ammount of thickened cream. For a thinner sauce, add more chicken stock, a little at a time.`);
	n.add(`This recipe will keep in an airtight container for up to 3 days in the fridge, or up to 3 months in the freezer. Allow to thaw before reheating.`);
}

{let n = new nutrition();
	n.serve = '200g';
	n.energy.cals = 432;
	n.carbs.g = 5;
	n.protein.g = 28;
	n.fat.g = 33;
	n.sfat.g = 14;
	n.tfat.g = 0.2;
	n.chol.mg = 176;
	n.Na.mg = 602;
	n.K.mg = 540;
	n.fibre.g = 1;
	n.sugar.g = 3;
	n.vitA.IU = 749;
	n.vitC.mg = 2;
	n.Ca.mg = 48;
	n.Fe.mg = 2;
	n.show();
}


