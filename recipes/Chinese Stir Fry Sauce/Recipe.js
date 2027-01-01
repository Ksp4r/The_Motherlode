const recipeData = {"title":"Chinese Stir Fry Sauce","version":"3.0.0","type":"Condiment","meal":["Condiment"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0






h = new header(`Chinese Stir Fry Sauce`,`Condiment`,`My secret weapon for mid week meals - an All Purposes Chinese Stir Fry Sauce, a versatile base that makes a wonderfully glossy sauce for any stir fry, including stir fried noodles. Affectionately named Charlie, store him in the fridge and heíll be there when you need him. Just add water!`);

i = new info('Prep Time', '2 min');
	  
i = new serving('Yield', 1.5, 'Cups');

i = new info('Derivative','RecipeTin Eats');

{let i = new ingredient('');
	i.add(125, 'ml light soy sauce<note-ref>, note 1');
	i.add(125, 'ml oyster sauce');
	i.add(65 'ml Shaoxing wine<note-ref>, note 5');
	i.add(40, 'g cornstarch');
	i.add(1, ' tbsp sugar');
	i.add(2, ' tbsp sesame oil');
	i.add(2, ' tsp ground white pepper');
i = new ingredient('Base Flavouring:');
	i.add('Garlic<note-ref>, minced or finely sliced');
	i.add('Ginger<note-ref>, minced or finely sliced');
	i.add('Fresh chillies<note-ref>, minced or finely sliced');
i = new ingredient('Additional Flavouring:');
	i.add('Sriracha<note-ref>, or other spicy addition');
	i.add('Sweet chilli sauce');
	i.add('Rice vinegar<note-ref>, for a touch of tartness');
	i.add('Fresh cilantro, coriander, or thai basil<note-ref>, for freshness');
	i.add('Garlic or chives<note-ref>, chopped');
	i.add(1, ' pinch of Chinese five spice powder');

}
m = new method('Ammount By Weight:');
	m.list.setAttribute('style','list-style-type:none;');
	m.add('Around 3 tbsp Stir Fry Sauce + 6 tbsp water per 500g of combined ingredients (proteins + vegetables + noodles if using).');

m = new method('');
	m.add('Combine ingredients in a jar and shake to combine. Store in fridge and shake before use.');

m = new method('To Use:');
	m.add('Heat 2 tbsp oil in a wok over high heat.');
	m.add('Add your choice of Base Flavourings and fry for 10 seconds or so to infuse oil.');
	m.add('Add stir fry ingredients in order of time to cook starting with ingredients that take longest to cook, leaving leafy greens, like the leaves of bok choy, until when you add the sauce (otherwise they will wilt and overcook).');
	m.add('Add noodles (if using), sauce and water, your choice of Additional Flavourings and any leafy greens.');
	m.add('Gently toss to combine and to let the sauce cook for around 1 minute. The sauce will become a thick, glossy sauce that coats your stir fry.');
	m.add('Serve immediately with rice - or for a low carb, low cal option, try ' + lnk('Cauliflower Rice','Cauliflower Rice!'));

n = new notes();
	n.add('Light soy sauce is lighter in colour that the more common dark soy sauce, but it is actually saltier. The main reason for using light soy sauce in this recipe is so the colour is not as dark. Substitute with all-purpose soy sauce. I use Lee Kum Kee and Pearl River brands for the light soy sauce. ');
	n.add(' If using dried rather than fresh noodles, add a few extra tablespoons of water.  The reason for this is that dried noodles, even after cooking them (usually just by covering them in hot water in a bowl), absorb more liquids than fresh noodles.  So you need more liquid to have a saucier finish.');
	n.add('To make this sauce vegan, substitute the oyster sauce with hoisin sauce. This gives the sauce a slight Chinese Five Spice Powder flavour which is thoroughly authentic!');
	n.add('This will last for weeks and weeks, depending on the expiry date of the ingredients you use. There is nothing in this that will go ‚Äúoff‚Äù, so just check the expiry date of the ingredients you use in this, and use that as a guide. I usually use mine in about 4 weeks, but it will definitely last longer. If you have it in the fridge for ages untouched, then you will need a butter knife or something to mix up the cornstarch that will settle and harden in the bottom of the jar.');
	n.add('Shaoxing wine plays an important part in giving this sauce depth of flavour so it tastes like the sauce you get at Chinese restaurants. Without it, the sauce will lack ‚Äúsomething‚Äù. Itís a cooking wine sold at supermarkets in Australia in the Asian section but much cheaper at Asian stores. It has a very long shelf life - years and years (and itís used in 99% of the Chinese recipes on my site). ');
	n.add('Best substitute is dry sherry, followed by Mirin or Japanese cooking sake. If you use Mirin, leave out the sugar in the recipe. However, for those who cannot have alcohol, apple juice or grape juice is the best substitute. Otherwise, chicken broth/stock, as a second fall back, with 2 teaspoons of white wine vinegar + &frac12; tsp sugar. ');
	n.add('<strong>IMPORTANT:</strong> If you use a sub, then the shelf life of the sauce will be determined by the shelf life of what you use as the sub.');
	n.add('These quantities make stir fries that are nicely coated with sauce, but without pools of sauce. The stir fry is saucier than the noodles, so it soaks into the rice. With the noodles, the sauce clings to it really well so you donít need pools of sauce. If you want more sauce, increase the amount of Stir Fry Sauce used with double the amount of water e.g. If you add 1 tbsp Stir Fry Sauce, add 2 tbsp water.');

n = new nutrition();
	n.serve = '&frac12; tbsp';
	n.energy = '34cal';
	n.protein.v = '0.6g';
	n.fat.v = '1.7g';
	n.carbs.v = '3.7g';
	n.sugar.v = '0.9g';
	n.Na.v = '504mg';
n.show();
	


