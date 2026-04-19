import Job from "../models/job.models.js"



export const createJob = async(req, res , next) => {
    try {
        const { title, company , status} = req.body;

        if(!title || !company){
            return res.status(400).json({message: "Please provide title and company",
                success: false
            })
        }

        const job = await Job.create({
            title,
            company,
            status,
            user: req.user._id
        })

        return res.status(201).json({
            message: "Job created successfully",
            success: true,
            job
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Internal server error",
            success: false
        })
    }
}