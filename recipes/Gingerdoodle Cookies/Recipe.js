const recipeData = {"title":"Gingerdoodle Cookies","version":"1.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






new header(`Gingerdoodle Cookies`,`Dessert`,`If you are looking for the best holiday cookie to bring to your Cookie Exchange, look no further than these Gingerdoodle Cookies! Gingerdoodles are the perfect cross between a gingerbread cookie and a snickerdoodle. They are so incredibly chewy, with a deep rich flavor, that everyone will beg you to share the recipe.`);

i = new info('Prep Time', '15 min');

 i = new info('Cook Time', '10 min');

 i = new serving('Yield', 28, 'Cookies');

 i = new info('Derivative', 'Jessica Segarra');

i = new ingredient('');
i.add(2, ' cups + 2 tbsp plain flour<note-ref>, note 1</note-ref>');
i.add(1, ' tbsp cornflour');
i.add(2, ' tsp bicarb soda');
i.add(1, ' tsp + 1 tsp cinnamon<note-ref>, divided</note-ref>');
i.add(0.5, ' tsp salt');
i.add(1, ' tsp ginger');
i.add(0.25, ' tsp cloves');
i.add(0.125, ' tsp nutmeg');
i.add(0.75, ' cup unsalted butter<note-ref>, softened</note-ref>');
i.add(0.75, ' cup light brown sugar');
i.add(0.25, ' cup + &frac14; cup caster sugar<note-ref>, divided</note-ref>');
i.add(0.25, ' cup molasses');
i.add(1, ' large egg');
i.add(2, ' tsp vanilla extract');

m = new method('');
m.add('Preheat oven to 175&deg;C and line 2 cookie sheets with a silicone mat or baking paper.');
m.add('In a medium-sized bowl, whisk together flour, cornflour, bicarb soda, 1 tsp cinnamon, salt, ginger, cloves, and nutmeg.');
m.add('In a small bowl, combine &frac14; cup caster sugar and remaining cinnamon.');
m.add('In a stand mixer cream the butter, brown sugar, and remaining caster sugar until light and fluffy, approximately 2-3 minutes. Add molasses, egg, and vanilla extract, mixing until well combined. Slowly add dry ingredients to wet ingredients, and mix until fully combined.');
m.add('Roll one heaping tablespoon of dough into balls and toss in cinnamon sugar mixture. Place on cookie sheets, leaving about 5cm for spreading.');
m.add('Bake for 10 minutes, until edges are just set. While warm and just out of the oven, sprinkle tops of cookies with any remaining cinnamon sugar mixture. Let rest on cookie sheets for a few minutes before transferring to a wire rack to cool completely. ');
m.add('Store in an airtight container for up to a week.');

n = new notes();
n.add('Use a spoon to fill measuring cup with flour until required amount is obtained. Scooping measuring cup directly into flour bag will firmly pack flour resulting in too much flour required for recipe.');

n.add('<strong>Comments:</strong>');
n.sub('"This recipe does not have enough flour. I added another &frac14; cup of flour and the cookies turned out much better than the first time I tried them."');
n.inner.setAttribute('style','font-style:italic;');



