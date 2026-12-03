# Limitaciones del motor de cálculo

Este motor ofrece una estimación estacionaria de cargas térmicas y mantiene varias simplificaciones que pueden afectar la selección final de equipos:

- **Ganancia solar:** usa factores fijos por orientación y valores de sombreado. No calcula la radiación incidente por hora/plano ni utiliza el SHGC del vidrio; la radiación recibida de NASA POWER no interviene actualmente en el cálculo.
- **Infiltración:** aplica un modelo simplificado con un área efectiva de fugas (ELA) estimada a partir del área de piso. No sustituye una ELA medida ni un análisis detallado de fugas, geometría, terreno y condiciones locales.
- **Respuesta térmica:** no modela el desfase ni el almacenamiento térmico de la envolvente. Es un cálculo estacionario, no una simulación horaria RTS.
- **Superficies:** el flujo actual no incluye cargas de techo ni de piso por transmisión.
- **Vidrio simple:** el catálogo indica U=5.8 W/m²·K, pero el motor calcula aproximadamente 5.35 W/m²·K a partir de su resistencia almacenada y las resistencias superficiales; no usa el U-factor declarado en las propiedades del vidrio.
- **Condiciones climáticas:** los promedios obtenidos de NASA POWER no equivalen a condiciones de diseño por percentil ASHRAE.
- **Margen:** se aplica un factor de seguridad uniforme del 20%; no reemplaza la revisión de supuestos, diversidad, controles ni criterios de selección del proyecto.

Este motor es una herramienta de pre-dimensionamiento. No sustituye un cálculo detallado RTS/ASHRAE ni el criterio de un ingeniero.
