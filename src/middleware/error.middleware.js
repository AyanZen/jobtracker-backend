const errorHandler = (err, req,res, next) => {
    console.error(err);

    res.status(500).json({
        message: err.message || "Internal server error",
        success: false
    })
    
}

export default errorHandler