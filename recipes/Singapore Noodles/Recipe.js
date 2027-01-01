const recipeData = {"title":"Singapore Noodles","version":"3.0.0","type":"Main","meal":["Main"],"style":["Asian"],"diet":[],"hero":[],"keyword":["Fast"]}

//Version 3.0.0






{let h = new header(`Singapore Noodles`);
	h.add(`One of the most popular stir fried noodles, made at home! Made with Chinese BBQ Pork (Char Siu), prawns/shrimp, egg and vegetables with a signature curry seasoning. See notes for a quick Char Siu and subs. This recipe makes 2 generous servings.`);
}

{let i = new info('Style');}

{let i = new info('Prep Time','15 min');}

{let i = new info('Cook Time','10 min');}

{let s = new serving('Yield', 2, 'Serves');}

{let i = new info('Derivative',`RecipeTin Eats`);}

{let i = new ingredient('Sauce:');
	i.add(2, ' tbsp soy sauce','note 1');
	i.add(2, ' tbsp Shaoxing wine','note 2');
	i.add(2.5, ' tsp curry powder','hot or ordinary, note 3');
	i.add(0.5, ' tsp sugar');
	i.add(0.5, ' tsp white pepper','or black');
i = new ingredient('Stir Fry:');
	i.add(100, 'g dried rice vermicelli noodles','note 4');
	i.add(2, ' tbsp peanut oil');
	i.add(10, ' medium raw shrimp','shelled and deveined');
	i.add(2, ' eggs','beaten');
	i.add(0.5, ' medium onion','yellow / brown / white, thinly sliced');
	i.add(4, ' cloves garlic','minced');
	i.add(1, ' tsp ginger','freshly grated');
	i.add(250, `g ${lnk('Char Siu Pork','Char Siu')}`,'thinly sliced, note 5');
	i.add(1, ' cup red capsicum');
	i.add(2, ' tsp hot green pepper','thinly sliced, to taste');
}

{let m = new method();
	m.add(`Combine the sauce ingredients in a small bowl and mix.`);
	m.add(`Place the rice vermicelli noodles in a large bowl filled with boiling water and soak as per packet instructions. Drain and set aside.`);
	m.add(`Heat half the oil in a wok or heavy-based frying pan over medium heat. Add the shrimp and cook until just cooked. <note-ref> About 3 minutes.</note-ref> Remove and set aside.`);
	m.add(`Add the egg to the wok and spread it out to make a thin omelette. Once set, use a spatula to roll it up. Remove from the wok and slice while still rolled.`);
	m.add(`Return the wok to medium heat and add the remaining oil. Add the garlic, ginger and onion and cook for 2 minutes until the onion is slightly softened.`);
	m.add(`Add the capsicum and cook for 1 minute.`);
	m.add(`Add the noodles and sauce and toss. Add the egg, pork, shrimp and chillies, <note-ref>if using</note-ref>. Toss until the sauce coats all the noodles and everything is heated through. <note-ref>About 1 - 2 minutes.</note-ref> Serve immediately.`);
}

{let n = new notes();
	n.add(`Use all-purpose or light soy sauce. Dark soy sauce has too intense a flavour.`);
	n.shaoxing;
	n.add(`Any generic curry powder is fine.`);
	n.add(`Wai Wai brand noodles are recommended if available, both for texture and it's ability to hold up to lots of tossing.`);
		n.write(`It may not seem like much, but the noodles will almost double in weight.`);
	n.add(`If you don't have store bought or homemade ${lnk('Char Siu Pork','Char Siu')}, substitute with diced chicken, bacon, ham or pork. Or leave it out and add more vegetables.`);
		n.write(`<strong>For a quick Char Siu:</strong>`);
			n.sub(`Make a small quantity of ${lnk('Char Siu Pork','Char Siu Marinade')} and marinate some pork chops for 20 minutes.`);
			n.sub(`Pan fry on medium until caramelised, or bake at 180&deg;C for ~20 minutes.`);
			n.sub(`Then use as per recipe.`);
	n.add(`Raw prawns hang straight, perfectly cooked prawns form a "C" shape, and overcooked prawns are tightly curled into an "O" shape.`);
}

{let n = new nutrition();
	n.serve = '319g';
	n.energy.cals = 555;
	n.fat.mg = 24;
	n.sfat.g = 5.5;
	n.tfat.g = 0;
	n.chol.mg = 221;
	n.Na.mg = 1469;
	n.K.mg = 574;
	n.carbs.g = 56;
	n.fibre.g = 4.9;
	n.sugar.g = 18;
	n.protein.g = 27;
	n.vitA.IU = 550;
	n.vitC.mg = 8.5;
	n.Ca.mg = 110;
	n.Fe.g = 4.14;
	n.show();
}


