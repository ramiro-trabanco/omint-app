import { CdcService } from "./CdcService";
import { VisitarService } from "./VisitarService";
import { PrestadorBase } from "./PrestadorBase";
import { TraumatologiaOrtopediaService } from "./TraumatologiaOrtopediaService";
import { FertiliaService } from "./FertiliaService";
import { AngelomeService } from "./AngelomeService";
import { BioqSaltaService } from "./BioqSaltaService";
import { BioqCastellanosService } from "./BioqCastellanosService";
import { BioqSanLorenzoService } from "./BioqSanLorenzoService";
import { ClinicaCuyoService } from "./ClinicaCuyoService";
import {GamaLaboratorioService} from "./GamaLaboratorioService";
import { IictService } from "./IictService";
import { LabAbrahamService } from "./LabAbrahamService";
import { BioqPergaminoService } from "./BioqPergamino";
import { SanBernardoService } from "./SanBernardoService";
import { SmiService } from "./SmiService";

const map: Record<string, new () => PrestadorBase> = {
    "angelome": AngelomeService,
    "bioqSalta": BioqSaltaService,
    "cdc": CdcService,
    "fertilia": FertiliaService,
    "traumatologiaortopedia": TraumatologiaOrtopediaService,
    "visitar": VisitarService,
    "bioqCastellanos": BioqCastellanosService,
    "bioqSanLorenzo": BioqSanLorenzoService,
    "clinicaCuyo": ClinicaCuyoService,
    "gamaLaboratorio": GamaLaboratorioService,
    "iict": IictService,
    "lababraham": LabAbrahamService,
    "bioqpergamino": BioqPergaminoService,
    "sanbernardo": SanBernardoService,
    "smi": SmiService,
};

export function createPrestador(id: string): PrestadorBase | null {
    const Prestador = map[id];
    return Prestador ? new Prestador() : null;
}

export function listPrestadores() {
    return Object.keys(map)
        .map(k => ({ id: k, name: new map[k]().displayName ?? k }))
        .sort((a, b) => a.name.localeCompare(b.name));
}