const recipeData = {"title":"Cheesy Nutmeg Kotopita with Bechamel Sauce","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






	
h = new header(`Cheesy Nutmeg Kotopita with Bechamel Sauce`,`Main`,`Here’s a super delicious recipe for kotopita with bechamel. Also known as Greek chicken pie or pita, this dish will be a hit all the time, every time. Try it today, love it forever....`);
	
i = new info('Prep Time', ' who knows?');

i = new info('Cook Time', ' 1 hour');

i = new info('Cool Time', ' 1 hour');

i = new info('Yields');
i.add(8, ' serves?');

i = new info('Derivative', 'Ken’s Kitchen');

i = new ingredient('Pie:');
i.add(450, 'g Chicken Breast');
i.add(1, ' Onion<note-ref>, roughly Chopped</note-ref>');
i.add(1, ' Leek<note-ref>, roughly Chopped</note-ref>');
i.add(6, ' Mushrooms<note-ref>, brown (Note 4) Chopped</note-ref>');
i.add(1, ' tbsp Paprika');
i.add(2, ' Cloves Garlic<note-ref>, chopped</note-ref>');
i.add(2, ' Bay leaves');
i.add(0.5, ' tsp nutmeg');
i.add(2, ' Sheets puff pastry<note-ref>, defrosted</note-ref>');

i = new ingredient('Bechamel Sauce:');
i.add(1/3, ' cup Butter');
i.add(1/3, ' cup Flour');
i.add(8, ' cups Milk<note-ref>, room temp.</note-ref>');
i.add(0.25, ' tsp nutmeg');
i.add(1, ' cup Kefalograviera<note-ref>, grated (Note 5)</note-ref>');

m = new method('Make the Filling:');
m.add('Brown the chicken in olive oil, seasoning each side with salt, pepper &amp; paprika.');
m.add('Saute the Onion, Leek, Garlic and Mushrooms in the same pan used for the chicken. season with salt, pepper and 1/2 tsp nutmeg.');
m.add('Cut the chicken into bite-sizes pieces and add to the vegetables with 2 bay leaves. cook until chicken turns white, then set aside.');

m = new method('Make the Bechamel Sauce:');
m.add('Add butter and flour to pot, add milk in small amounts while stirring constantly to avoid burning. season with salt &amp; pepper, add 1/8 to &frac14; tsp of nutmeg, remove bay leaves, then introduce chicken filling and stir.');

m = new method('Assemble & Bake Pie:');
m.add('Preheat oven to 190&deg;C. Defrost puff pastry and add to a 23 x 32cm pan.');
m.add('Add cheese to pot and stir, then spoon filling into pastry.<note-ref> Note 1.</note-ref>');
m.add('Add puff pastry on top to cap and turn the edges in to prevent spilling while cooking.<note-ref> Notes 2 & 3.</note-ref>');
m.add('Poke some air vents into the top of the pie, then bake for 45 minutes - 1 hour, untill the top becomes golden brown.');
m.add('let set for 45 minutes - 1 hour and serve.');

n = new notes();
n.add('when spooning filling into pastry, you may grate an extra cheese layer on top if desired.');
n.add('Applying the cap to the pie will be easier if the lining of the pastry is left on, just place the pastry on top, then remove the lining.');
n.add('Applying a quick, gentle egg wash and a sprinkling of sesame seeds will give a nice glossy sheen and add to the presentation of the pie.');

n.label('Substitutions:');
n.add('<strong>Brown Mushrooms:</strong> Can be substituted for any type of mushroom you prefer');
n.add('<strong>Kefalograviera:</strong> May be substituted for any sharp cheese (parmesan, kefalotiri ect.)');




