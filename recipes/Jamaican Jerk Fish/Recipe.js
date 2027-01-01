const recipeData = {"title":"Jamaican Jerk Fish","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Jamaican Jerk Fish`,`Main`,`Jerk seasoning adds a stack of flavour and makes the surface crispy too. Quick way to make a dish that punches way above its weight for effort vs results. Iíve used it for white fish fillets here but it will be excellent with salmon, prawns/shrimp, chicken or turkey.`);
	
i = new info('Prep Time', '5 min');
	
i = new info('Cook Time', '6 min');
	
i = new info('Resting Time', '2 min');
	
i = new serving('Yield', 4, 'Serves');
	
i = new info('Derivative','RecipeTin Eats');
	
i = new ingredient('Seasoning');
	i.add(3, ' tsp garlic powder');
	i.add(3, ' tsp onion powder');
	i.add(2, ' tsp cooking salt<note-ref>, or 1&frac12; tsp table salt, note 3</note-ref>');
	i.add(3, ' tsp dried thyme');
	i.add(2.5, ' tsp brown sugar<note-ref>, lightly packed, note 2</note-ref>');
	i.add(2.25, ' tsp cayenne pepper<note-ref>, itís spicy! See note 1</note-ref>');
	i.add(1.5, ' tsp smoked paprika<note-ref>, sub ordinary paprika</note-ref>');
	i.add(1.25, ' tsp allspice powder');
	i.add(0.5, ' tsp cinnamon powder');
	i.add(0.5, ' tsp nutmeg powder');
	
m = new method('');
	m.add("Mix the Jerk Seasoning spices together in a bowl then spread in a small tray that is just large enough to fit one fish fillet.");
	m.add("Pat fish dry with a paper towel. Then coat both sides of each fillet with the jerk seasoning, pressing to adhere. Shake off excess, place on a clean plate and coat remaining fish.");
	m.add("Heat half the oil in a large non-stick pan over high heat. When you see small wisps of smoke, place 2 fillets presentation side down and cook for 2 minutes.");
	m.add("The spice crust should be a deep bronze colour with a reddish tinge. Cook the other side for 1 minute until the target internal temperature is 55&deg;C, or the fish flakes easily at the thickest point.");
	m.add("Rest on a rack for 2 minutes <note-ref>(to preserve crispy spice crust)</note-ref> then serve!");
	
n = new notes();
	n.add('This recipe packs a good punch of spiciness, as is traditional! But itís balanced out by the sweetness and other spices. If you canít handle spicy food, reduce the cayenne. Just start with a bit then taste the spice mix.<br/><br/>Thereís so many spices in Jerk seasoning, if youíre missing one (or two‚Ä¶) itís not the end of the world, youíll still end up with a terrific Jamaican spice blend! Here are substitution suggestions:');
	n.sub("<strong>Garlic powder:</strong> More onion powder, and vice versa");
	n.sub("<strong>Dried thyme:</strong> oregano");
	n.sub("<strong>Brown sugar:</strong> 1&frac34; tsp caster sugar / superfine sugar");
	n.sub("<strong>Cayenne pepper:</strong> Pure ground chilli, red pepper flakes, &frac12; tsp freshly ground black pepper or omit if you want not spicy");
	n.sub("<strong>Smoked paprika:</strong> ordinary paprika");
	n.sub("<strong>Allspice powder:</strong> Mixed spice");
	n.sub("<strong>Cinnamon powder:</strong> Try not to leave this out! It adds an irreplaceable special touch.");
	n.sub("<strong>Nutmeg powder:</strong> More cinnamon");
	n.add("When measuring the brown sugar, just scoop then level the teaspoon measure. Donít pack the brown sugar in tightly before levelling.");
	n.add("2 tsp may sound like a lot but because we are using thin pieces of fish, there is a lot of surface area to cover, plus you wonít use all the seasoning (you need excess to properly coat fish). We tried this recipe with varying salt levels, and this is the right amount using cooking salt / cooking salt. If using table salt (which is finer), decrease to 1&frac12; tsp.");
	n.add("This seasoning will be terrific with any fish fillet suitable for pan frying. The only trick here is to use thin fillets up to 1.5cm at the thickest point so it will cook through in 3 minutes per recipe, before the jerk seasoning turns too dark. Remember - as soon as fish hits the hot pan, it will contract and will increase to around 2cm thick.");
	n.add("<strong>Other proteins:</strong> Thin chicken breast, thighs or pork steaks (either pound or cut in half horizontally), shrimp/prawns. Toss in seasoning then pan fry.");
	n.add('<strong>Vegetables:</strong> Par-cook the vegetables on the stove or BBQ then add the seasoning towards the end, else it may burn before you finish cooking the vegetables. Try thick slices of large mushrooms or eggplant steaks for a ‚Äúmeaty‚Äù meal. Alternatively, toss vegetables in olive oil + the seasoning then roast using using directions in these recipes (skip the seasonings/flavour, just use cutting, prep, bake temp + time) - broccoli, cauliflower, carrots, eggplant, Roasted Vegetables, Garlic Roasted Mushrooms, roast potatoes.');
	n.add('Leftovers will keep for 2 days in the fridge. Not suitable for freezing.');
	
n = new nutrition();
	n.energy = '249cal';
	n.protein.v = '33g';
	n.fat.v = '10g';
	n.sfat.v = '2g';
	n.chol.v = '80mg';
	n.carbs.v = '8g';
	n.sugar.v = '3g';
	n.fibre.v = '1g';
	n.Fe.v = '2mg';
	n.Na.v = '1,251mg';
	n.K.v = '574mg';
	n.Ca.v = '47mg';
	n.vitA.v = '796IU';
	n.vitC.v = '2mg';
n.show();
	


