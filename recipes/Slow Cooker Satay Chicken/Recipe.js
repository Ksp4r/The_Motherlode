const recipeData = {"title":"Slow Cooker Satay Chicken","version":"3.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0






{let h = new header(`Slow Cooker Satay Chicken`);
	h.add(`If you like Healthy Slow Cooker Meals, you're going to love this quick take on a Peanut Satay.  For me, slow cookers are my ticket to keeping organised and healthy in winter. This satay is packed full of veg and is so simple to make, you don't even have to cut the chicken.`);
}

{let i = new info(`Cook Time`,`6 hr 10 min`);}

{let s = new serving(`Yield`, 6, `Serves`);}

{let i = new info(`Derivative`,`Stacey Clare`);}

{let i = new ingredient();
	i.add(`${measure(500)}g chicken thigh`);
	i.add(`${measure(1)} large onion`,`diced`);
	i.add(`${measure(1, `i`)} red capsicum`,`finely diced`);
	i.add(`${measure(3, `i`)} cloves garlic`,`minced`);
	i.add(`${measure(5)}cm fresh ginger`,`grated`);
	i.add(`${measure(1,`i`)} large carrot`,`grated`);
	i.add(`${measure(1,`i`)} handful baby spinach`);
	i.add(`${measure(1/3,`i`)} cup crunchy peanut butter`);
	i.add(`${measure(3,`i`)} tbsp tamari / soy sauce`);
	i.add(`${measure(2,`i`)} tbsp Worcestershire sauce`);
	i.add(`${measure(2,`i`)} tbsp sugar`);
	i.add(`${measure(1, `i`)} cup bone broth`);
	i.add(`${measure(200)}ml coconut milk`);
}

{let i = new ingredient(`Cauliflower Rice:`);
	i.add(`${measure(1,'i')} small head cauliflower`);
	i.add(`${measure(0.25,'i')} cup broth`);
	i.add(`${measure(2,'i')} tbsp olive oil`);
}

{let m = new method();
	m.add(`Brown the onion, capsicum, garlic and ginger in a little coconut oil.`);
	m.add(`Add in all the sauces, broth and coconut milk. Stir until the chunks are gone, then add in the chicken and remaining vegetables.`);
	m.add(`When the chicken is done, pull it out and shred it, then return it to the pan/cooker.`);
	m = new method(`Cauliflower Rice:`);
	m.add(`Break the cauliflower head apart and pulse in a food processor until it looks like rice.`);
	m.add(`Lightly cook the cauliflower in a hot pan with the oil and broth, stirring constantly until the cauliflower is just soft. <note-ref>~1 minute.</note-ref>`);
	m.add(`Serve with generous spoonfuls of the Satay.`);
}

{let n = new notes();
	n.add(`Use leftover satay to top pizzas.`);
	n.add(`<strong>Cook Times:</strong>`);
		n.sub(`<strong>Pressure Cooker:</strong> 25 minutes.`);
		n.sub(`<strong>Slow Cooker:</strong> 6 hours on low, 3 hours on high.`);
		n.sub(`<strong>Cooktop:</strong> 45 minutes.`);
}


