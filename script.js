import java.io.*;
import javax.servlet.*;
import javax.servlet.http.*;
import javax.servlet.annotation.*;

@WebServlet("/SubmitAssignmentServlet")
@MultipartConfig
public class SubmitAssignmentServlet extends HttpServlet {
    protected void doPost(HttpServletRequest request, HttpServletResponse response) 
            throws ServletException, IOException {
        
        // 1. Get text data from the HTML textarea
        String comment = request.getParameter("studentComment");
        
        // 2. Get the uploaded file from the HTML input
        Part filePart = request.getPart("assignmentFile");
        String fileName = filePart.getSubmittedFileName();

        // 3. Logic to save to MySQL (Database Layer)
        // [Database Connection Code Goes Here]
        System.out.println("Received file: " + fileName + " with comment: " + comment);

        // 4. Redirect back to the dashboard upon success
        response.sendRedirect("index.html#dashboard");
    }
}