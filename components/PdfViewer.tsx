import CloseIcon from "@mui/icons-material/Close";
import IconButton from "@mui/material/IconButton";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import {SpecialZoomLevel, Viewer} from "@react-pdf-viewer/core";
import {defaultLayoutPlugin} from "@react-pdf-viewer/default-layout";
import "@react-pdf-viewer/core/lib/styles/index.css";
import "@react-pdf-viewer/default-layout/lib/styles/index.css";
import {Worker} from "@react-pdf-viewer/core";

import {useSystemValues} from "@/contexts/ValueContext";
import {useRouter} from "next/router";

export default function PdfViewer() {
    const {fileURL, setFileURL, setUtmParams} = useSystemValues();
    const router = useRouter();

    const defaultLayoutPluginInstance = defaultLayoutPlugin();
    return (
        <Worker workerUrl="https://unpkg.com/pdfjs-dist@3.2.146/build/pdf.worker.min.js">
            <Dialog
                fullWidth={true}
                maxWidth="xl"
                open={!!fileURL}
                onClose={() => {
                    setFileURL(null);
                    // delete router.query["open-pdf"];
                    // router.push({ pathname: router.pathname, query: router.query });
                }}
                PaperProps={{
                    style: {
                        minHeight: "90%",
                        maxHeight: "90%",
                    },
                }}
            >
                <DialogTitle>
                    <IconButton
                        aria-label="close"
                        onClick={() => {
                            setFileURL(null);
                            // delete router.query["open-pdf"];
                            // router.push({ pathname: router.pathname, query: router.query });
                        }}
                        sx={{
                            position: "absolute",
                            right: -5,
                            top: -5,
                        }}
                    >
                        <CloseIcon/>
                    </IconButton>
                </DialogTitle>
                <DialogContent>
                    <Viewer
                        fileUrl={`/${fileURL}`}
                        plugins={[defaultLayoutPluginInstance]}
                        defaultScale={SpecialZoomLevel.ActualSize}
                    />
                    ;
                </DialogContent>
            </Dialog>
        </Worker>
    );
}
