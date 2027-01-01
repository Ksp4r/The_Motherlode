const recipeData = {"title":"Crispy Herb Baked Chicken with Gravy","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






new header(`Crispy Herb Baked Chicken with Gravy`,`Main`,`This is a fantastic, easy way to make "roast chicken" for loads of people without the fuss of man handling a whole chicken! Quick to prepare, no advance marinating or brining, the idea here is high temp cooking which really seals in the juices, creating crispy skin and meat that’s so juicy, it’s ideal for reheating to serve (which is what we did for a 40 guest Christmas lunch last weekend). Bonus mess-free way of making gravy with outrageously delicious flavour.`);

i = new info('Prep Time', '5 min');

 i = new info('Cook Time', '35 min');

 i = new serving('Yield', 6, 'Serves');

 i = new info('Derivative', 'RecipeTin Eats');

i = new ingredient('Chicken:');
i.add(1800, 'g chicken<note-ref>, note 1');
i.add(1, ' tbsp vegetable / peanut / canola oil<note-ref>, note 2');

i = new ingredient('Gravy:');
i.add(3, ' tbsp flour');
i.add(1.5, ' cups chicken stock / broth');
i.add(0.75, ' tsp dark soy sauce<note-ref>, or gravy browner liquid');
i.add('Salt and pepper to taste');

i = new ingredient('Herb Rub: <note-ref>(Note 3)</note-ref>');
i.add(1, ' tsp dried oregano');
i.add(1, ' tsp dried rosemary');
i.add(1, ' tsp dried thyme');
i.add(1, ' tsp dried sage<note-ref>, or &frac12; tsp ground sage');
i.add(0.75, ' tsp dried marjoram');
i.add(1, ' tsp cooking salt<note-ref>, or 1&frac34; tsp sea salt flakes');
i.add(0.5, ' tsp black pepper');

m = new method('Fridge-dry skin: <note-ref>(Optional, for crispy skin)</note-ref>');
m.add('Pat chicken skin dry with paper towels. Leave chicken in fridge overnight, uncovered, to dry skin out.');

m = new method('Cooking:');
m.add('Preheat oven to 240&deg;C. Line tray with foil then baking paper, place rack on tray.<note-ref> Note 4.');
m.add('Mix the Herb Rub in a bowl.');
m.add('Pat chicken skin dry with paper towel. Drizzle with oil and rub all over, then sprinkle with Herb Rub. Use hands to rub herbs all over the chicken, getting right into all the cracks and crevices. Place on rack.');
m.add('<strong>Thighs & Drumsticks:</strong> Arrange thigh pieces skin side up, and for drumsticks the side with the most skin up.');
m.add('<strong>Butterflied / Spatchcocked:</strong> Arrange breast side up with tail end of chicken pointed back towards back of oven, neck end closest to door.');

m = new method('Roasting:');
m.add('<strong>Thighs & Drumsticks:</strong> roast for 35 minutes or until internal temperature is 75&deg;C/165&deg;F, or juices run clear when pierced in the middle.');
m.add('<strong>Butterflied / Spatchcocked:</strong> roast for 45 minutes, or until internal temperature is: 66&deg;C / 151&deg;F for the breast AND 75&deg;C/165&deg;F when inserted into the joint between the leg and the thigh.');
m.add('If skin isn’t browned/crispy enough, flick grill/broiler on high for 1 - 3 minutes. <note-ref> CAREFUL - browns super quick!');
m.add('Tent VERY loosely with foil (to preserve crispy skin) for 5 minutes.');

m = new method('Gravy:');
m.add('Scrape every bit of juice, fat and all the brown stuff off the tray into a saucepan.');
m.add('Turn stove onto medium. Once juices are bubbling, add flour and whisk to combine.');
m.add('Slowly pour in broth, whisking as you go. Add soy sauce or gravy browner and pepper.');
m.add('Continue stirring for 3 to 5 minutes - as it becomes steamy, gravy will thicken.');
m.add('Once it becomes a syrupy consistency, remove from stove. Adjust salt to taste right at end, then pour into jug.');

m = new method('To Serve:');
m.add('Carve up the chicken as you would a roast chicken. Cut breast into 3 or 4 pieces. Cut thighs in half along the bone.');
m.add('Pile it all up onto a plate, garnish with parsley or other fresh herbs. Serve with gravy!');

n = new notes();
n.add('Use thigh and drumsticks (skin on and bone in) for an easy option. Use butterflied/spatchcock if you want some breast meat as well the dark meat (thighs, drumsticks etc). Either cut your own (cut down either side of chicken spine, open up and crack bone to flatten) or buy already butterflied.');
n.add('This recipe calls for high temperature cooking to achieve crispy skin. Olive oil smoke point is too low for this recipe, and butter will burn. Water content in butter will also prevent crispy skin from forming.');
n.add('This combo of herbs gives this chicken a really terrific herb flavour reminiscent of rotisserie chicken. But feel free to switch out the herbs. I do not recommend adding fresh garlic as it burns. Also, do not add powdered spices as this too will affect the skin crispiness.');
n.add('Rack required to ensure pan juices brown and keep chicken out of fat. If you don’t have one, that’s ok - it will still work just fine, underside of chicken just a bit oilier! Foil and baking paper is essential here - need to be able to scrape every bit of juice off the paper into the saucepan to make the gravy! Bonus: less cleaning up.');
n.add('<strong>Storing & Reheating:</strong> Keep skin loosely covered and cool. Place in container and refrigerate overnight (up to 3 days, but 24 hrs best). On day of, place in a tray in single layer and loosely cover with foil. Place in 180&deg;C oven for 15 minutes until warmed through (not piping hot), then uncovered for 5 minutes. This works great for serving loads of people - really juicy chicken, even the breast! won’t be crispy like fresh made but no one complains because the herb flavour is so great plus you’ve got the gravy. Reheat gravy on stove or microwave.');

n = new nutrition();
n.energy = '331cal';
n.protein.v = '27g';
n.fat.v = '24g';
n.sfat.v = '8g';
n.chol.v = '108mg';
n.carbs.v = '1g';
n.sugar.v = '1g';
n.fibre.v = '1g';
n.Fe.v = '2mg';
n.Na.v = '489mg';
n.K.v = '272mg';
n.Ca.v = '19mg';
n.vitA.v = '202IU';
n.vitC.v = '2mg';
n.show();



