const recipeData = {"title":"Simple Shepherd's Pie","version":"3.0.0","type":"Main","meal":["Main","Pie"],"style":["Australian"],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0






{let h = new header(`Simple Shepherd's Pie`);
	h.add(`Why is shepherd’s pie an Aussie favourite? Because it’s packed with meat, potatoes, vegetables and cheese. Today’s recipe is so good you’re sure to go back for seconds.`);
}

{let i = new info('Style');}

{let i = new info('Cook Time','30 min');}

{let s = new serving('Yield', 6, 'Serves');}

{let i = new info('Derivative',`Your Life Choices`);}

{let i = new ingredient();
	i.add(500, 'g ground beef','or mince');
	i.add(1, ' cup onion','chopped');
	i.add(2, ' cup frozen corn','thawed');
	i.add(2, ' cup frozen peas','thawed');
	i.add(2, ' tbsp tomato sauce','or ketchup');
	i.add(1, ' tbsp Worcestershire sauce');
	i.add(2, ' tsp garlic','minced');
	i.add(1, ' tbsp cornflour');
	i.add(1, ' tsp beef buillon granules');
	i.add(0.5, ' cup cold water');
	i.add(0.5, ' cup sour cream');
	i.add(3.5, ' cup mashed potatoes','prepared with milk & butter');
	i.add(0.75, ' cup cheddar','shredded');
}

{let m = new method();
	m.add(`In a large pan, cook the beef and onion over medium heat, then drain.`);
	m.add(`Stir in the corn, peas, tomato sauce, Worcestershire sauce and garlic, reduce the heat, cover and cook for 5 minutes.`);
	m.add(`In a small bowl, combine the cornflour, buillon and water and stir into the beef mixture. Bring to a boil and cook until thickened, stirring constantly.`);
	m.add(`Stir in the sour cream and heat. Spread the mashed potatoes over the top and sprinkle with cheese.`);
	m.add(`Cover and cook until the potatoes are heated through and the cheese is melted.`);
}


