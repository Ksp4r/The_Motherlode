const recipeData = {"title":"Tumeric Chicken Soup","version":"3.0.0","type":"Main","meal":["Main","Soup"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0






{let h = new header(`Tumeric Chicken Soup`);
	h.add(`This Anti-Inflammatory Turmeric Chicken Soup combines the healing powers of turmeric with the comforting warmth of a classic chicken soup. Packed with vegetables and enhanced by the richness of coconut milk, this soup is not only soothing and delicious but also offers health benefits, making it a perfect meal for those seeking comfort and nourishment.`);
}

{let s = new serving('Yield', 8, 'Serves');}

{let i = new info('Derivative',`Foody Healthy Life`);}

{let i = new ingredient();
	i.add(0.25, ' cup olive oil');
	i.add(1, 'medium onion','diced');
	i.add(3, ' large carrots','thinly sliced');
	i.add(3, ' stalks celery','thinly sliced');
	i.add(1, ' tsp kosher salt');
	i.add(3, ' cloves garlic','chopped');
	i.add(1, ' tsp tumeric');
	i.add(1, ' tsp pultry seasoning');
	i.add(6, ' cups chicken broth');
	i.add(400, 'ml coconut milk');
	i.add(567, 'g chicken thigh / breast','boneless, skinless');
	i.add(284, 'g frozen peas','optional');
	i.add(0.25, ' cup fresh parsley','chopped, to garnish');
	i.add(0.5, ' tsp black pepper');
	i.add('Extra kosher salt','to taste');
}

{let m = new method();
	m.add(`Heat olive oil in a large pot over medium heat. Add the diced onion, leek, carrots and celery and sprinkle with the kosher salt to release the juices of the vegetables. Cook until the vegetables are tender. <note-ref>5 - 7 minutes.</note-ref>`);
	m.add(`Stir in the garlic, tumeric and poultry seasoning and cook for a furhter 1 - 2 minutes until the garlic is fragrant and the spices are well distributed.`);
	m.add(`Add the chicken broth and bring the mixture to a simmer.`);
	m.add(`Stir in the coconut milk and place the chicken in the pot, then simmer gently until the chicken is fully cooked. <note-ref>20 - 25 minutes.</note-ref>`);
	m.add(`Remove the chicken and shred with forks, then return it to the pot along with the peas. Simmer for a further 5 minutes until heated through.`);
	m.add(`Season with black pepper and extra kosher salt, to taste. For a burst of freshness, stir in fresh parsely and and serve.`);
}

{let n = new nutrition();
	n.energy.cal = 298;
	n.fat.g = 20;
	n.sfat.g = 10
	n.carbs.g = 11;
	n.sugar.g = 4;
	n.chol.mg = 70;
	n.Na.mg = 1037;
	n.protein.g = 18;
	n.vitK.ug = 49;
	n.Mn.mg = 0.72;
	n.vitB6.mg = 0.46;
	n.vitC.mg = 20;
	n.P.mg = 241;
	n.Fe.mg = 3;
	n.fibre.g = 3;
	n.vitB12.ug = 0.49;
	n.Ca.mg = 49;
	n.K.mg = 531;
	n.Mg.mg = 58;
	n.show();
}


