const recipeData = {"title":"Keto Keftedes","version":"3.0.0","type":"Main","meal":["Main","Side"],"style":["Greek"],"diet":["Keto","Gluten Free"],"hero":["Pork Mince","Beef Mince"],"keyword":["Fast","Simple"]}

//Version 3.0.0






{let h = new header(`Keto Keftedes`);
	h.add(`These tasty keto Greek meatballs are very easy to make, juicy, and not dry. They're the perfect finger food served with Greek dip. This keto Greek meatballs recipe is very low-carb, gluten-free, and delicious.`);
}

{let i = new info('Style');}

{let i = new info('Prep Time','15 min');}

{let i = new info('Cook Time','15 min');}

{let s = new serving('Yield', 6, 'Serves');}

{let i = new info('Derivative',`My Keto Kitchen`);}

{let i = new ingredient();
	i.add(400, 'g beef mince');
	i.add(400, 'g pork mince');
	i.add(1, 'small onion','grated');
	i.add(1, ' clove garlic','grated');
	i.add(1, ' large egg');
	i.add(0.5, ' cup pork rind','crumbled into dust');
	i.add(1/3, ' cup parsley','chopped');
	i.add(1, ' tbsp dried mint');
	i.add(2, ' tsp ground cinnamon');
	i.add(1, ' tsp salt');
	i.add(0.5, ' tsp ground pepper');
	i.add(2, ' tbsp olive oil');
}

{let m = new method();
	m.add(`Place all the ingredients, except the olive oil, into a large mixing bowl and mix well.`);
	m.add(`Take 2 - 3 tbsp of the mixture at a time and roll into meatballs. Heat the oil in a large, non-stick frying pan over high heat.`);
	m.add(`Cook the meatballs, in batches to avoid crowding the pan, until browned and cooked through. Serve with ${lnk('Keto Garlic Sauce')}.`);
}

{let n = new notes();
	n.add(`Store meatballs in the fridge for up to 4 days, or freeze for up to 3 months.`);
}

{let n = new nutrition();
	n.serve = '200g';
	n.energy.cals = 419;
	n.carbs.g = 2;
	n.protein.g = 25;
	n.fat.g = 34;
	n.sfat.g = 11;
	n.chol.mg = 132;
	n.Na.mg = 529;
	n.K.mg = 417;
	n.fibre.g = 1;
	n.sugar.g = 1;
	n.vitA.IU = 360;
	n.vitC.mg = 6;
	n.Ca.mg = 44;
	n.Fe.mg = 3;
	n.show();
}


