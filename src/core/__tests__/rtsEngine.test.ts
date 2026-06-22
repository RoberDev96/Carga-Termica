import { calculateLoads } from '../rtsEngine';

test('calculateLoads returns cooling and heating objects with numbers', () => {
  const cfg: any = {
    nombreProyecto: 'Test',
    areaMurosNorte: 10,
    areaMurosSur: 10,
    areaMurosEste: 5,
    areaMurosOeste: 5,
    areaVentanasNorte: 2,
    areaVentanasSur: 2,
    areaVentanasEste: 1,
    areaVentanasOeste: 1,
    numPersonas: 2,
    tipoActividad: 'seatedVeryLight',
    potenciaLuces: 200,
    potenciaEquipos: 100,
    temperaturaInterior: 24,
    materialMuro: 'ladrilloHueco',
    materialVentana: 'vidrio_doble_estandar',
    ciudad: 'madrid',
    presionAtmosferica: 101.325,
    humedadRelativaExterior: 50,
    humedadRelativaInterior: 50,
    alturaEdificio: 3,
    areaPiso: 50,
    shieldingClass: 3,
    velocidadViento: 3.5
  };

  const res = calculateLoads(cfg);
  expect(res.cooling.watts).toBeGreaterThanOrEqual(0);
  expect(res.heating.watts).toBeGreaterThanOrEqual(0);
  expect(typeof res.cooling.TR).toBe('number');
});
